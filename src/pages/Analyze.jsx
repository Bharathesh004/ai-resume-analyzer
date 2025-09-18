import React, { useMemo, useState } from 'react';
import { GlobalWorkerOptions, getDocument } from 'pdfjs-dist';
import pdfWorker from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { Sparkles, UploadCloud, FileText, Building2, Bot, CheckCircle2, AlertTriangle, Copy } from 'lucide-react';
import { pipeline, env } from '@xenova/transformers';

// Configure Transformers.js to be browser-friendly and reliable without special headers
env.allowLocalModels = false;
env.useBrowserCache = true;
// Force single-threaded WASM to avoid SharedArrayBuffer/COOP/COEP requirements
env.backends.onnx.wasm.numThreads = 1;
// Ensure WASM files are fetched from a CDN
env.backends.onnx.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.18.0/dist/';

// Configure PDF.js worker to the same version as the library bundled by Vite
GlobalWorkerOptions.workerSrc = pdfWorker;

const readTextFromFile = (file) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result || '');
		reader.onerror = reject;
		reader.readAsText(file);
	});
};

const readArrayBufferFromFile = (file) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result);
		reader.onerror = reject;
		reader.readAsArrayBuffer(file);
	});
};

const extractTextFromPdf = async (file) => {
	const data = await readArrayBufferFromFile(file);
	const pdf = await getDocument({ data }).promise;
	let text = '';
	for (let i = 1; i <= pdf.numPages; i++) {
		const page = await pdf.getPage(i);
		const content = await page.getTextContent();
		const strings = content.items.map((item) => item.str);
		text += strings.join(' ') + '\n\n';
	}
	return text.trim();
};

const tokenize = (text) => {
	return (text || '')
		.toLowerCase()
		.replace(/[^a-z0-9+\-#\. ]/g, ' ')
		.split(/\s+/)
		.filter(Boolean);
};

const computeHeuristicAnalysis = ({ resumeText, jobDescription, company }) => {
	const resumeTokens = tokenize(resumeText);
	const jdTokens = tokenize(jobDescription);
	const resumeSet = new Set(resumeTokens);
	const jdSet = new Set(jdTokens);

	const stop = new Set(['the','and','for','with','you','your','our','to','in','of','a','an','on','at','as','by','is','are','be','this','that','from','or','we']);
	const jdKeywords = Array.from(jdSet).filter((t) => t.length > 2 && !stop.has(t));
	const matches = jdKeywords.filter((k) => resumeSet.has(k));
	const gaps = jdKeywords.filter((k) => !resumeSet.has(k));

	const matchScore = Math.round((matches.length / Math.max(1, jdKeywords.length)) * 100);

	return {
		match_score: matchScore,
		strengths: matches.slice(0, 15),
		gaps: gaps.slice(0, 15),
		optimization_tips: [
			'Quantify achievements with metrics (e.g., increased X by Y%).',
			"Mirror key phrases from the job description where applicable.",
			'Prioritize relevant experience and skills near the top.',
			'Keep bullets concise and impact-focused (action verb + result).',
		],
		tailored_summary: `Tailor your resume toward ${company || 'the company'} by emphasizing the strongest overlaps and addressing the top gaps above.`,
	};
};

const useOpenRouter = () => {
	const key = import.meta.env.VITE_OPENROUTER_API_KEY;
	return typeof key === 'string' && key.trim().length > 0 ? key : null;
};

async function analyzeWithOpenRouter({ resumeText, jobDescription, company, apiKey }) {
	const messages = [
		{
			role: 'system',
			content:
				'You are an expert resume coach. Analyze the resume against the job description and company context. Respond ONLY as compact JSON with keys: match_score (0-100), strengths (array of strings), gaps (array of strings), optimization_tips (array of strings), tailored_summary (string). Do not include markdown code fences.',
		},
		{
			role: 'user',
			content: [
				`Resume:\n${resumeText}`,
				`Job Description:\n${jobDescription}`,
				`Company:\n${company}`,
			].join('\n\n'),
		},
	];

	const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
		method: 'POST',
		headers: {
			'Authorization': `Bearer ${apiKey}`,
			'Content-Type': 'application/json',
			'HTTP-Referer': typeof window !== 'undefined' ? window.location.origin : 'http://localhost',
			'X-Title': 'Lexi Resume Analyzer',
		},
		body: JSON.stringify({
			model: 'openrouter/auto',
			messages,
			temperature: 0.2,
		}),
	});

	if (!res.ok) {
		throw new Error(`OpenRouter error: ${res.status}`);
	}
	const data = await res.json();
	const content = data?.choices?.[0]?.message?.content || '';
	try {
		return JSON.parse(content);
	} catch {
		// If the model returned non-JSON text, fallback to heuristic with a note
		return {
			...computeHeuristicAnalysis({ resumeText, jobDescription, company }),
			tailored_summary: (content || '') || 'AI response could not be parsed. Showing heuristic insights.',
		};
	}
}

async function analyzeWithPuterIfAvailable({ resumeText, jobDescription, company }) {
	const puter = typeof window !== 'undefined' ? (window.puter || window.Puter || window.PUTER) : null;
	if (!puter) return null;

	const system = 'You are an expert resume coach. Analyze the resume against the job description and company context. Respond ONLY as compact JSON with keys: match_score (0-100), strengths (array of strings), gaps (array of strings), optimization_tips (array of strings), tailored_summary (string). Do not include markdown code fences.';
	const user = [
		`Resume:\n${resumeText}`,
		`Job Description:\n${jobDescription}`,
		`Company:\n${company}`,
	].join('\n\n');

	// Try OpenAI-compatible Chat Completions first
	try {
		const chat = puter.ai?.chat?.completions;
		if (chat?.create) {
			const resp = await chat.create({
				model: 'gpt-4o-mini',
				messages: [
					{ role: 'system', content: system },
					{ role: 'user', content: user },
				],
				temperature: 0.2,
			});
			const content = resp?.choices?.[0]?.message?.content || '';
			try { return JSON.parse(content); } catch {}
			return { ...computeHeuristicAnalysis({ resumeText, jobDescription, company }), tailored_summary: content };
		}
	} catch {}

	// Try Responses API shape
	try {
		const responses = puter.ai?.responses;
		if (responses?.create) {
			const resp = await responses.create({
				model: 'gpt-4o-mini',
				input: [
					{ role: 'system', content: system },
					{ role: 'user', content: user },
				],
			});
			const content = resp?.output_text || resp?.content || '';
			try { return JSON.parse(content); } catch {}
			return { ...computeHeuristicAnalysis({ resumeText, jobDescription, company }), tailored_summary: content };
		}
	} catch {}

	return null;
}

// Free, on-device analysis using Transformers.js sentence embeddings
// Computes cosine similarity between resume and job description
let cachedEmbedder = null;
async function getLocalEmbedder() {
	if (cachedEmbedder) return cachedEmbedder;
	// This will download a small sentence-embedding model on first use (~25MB)
	// If the download fails (offline/CORS), the caller should catch and fallback
	cachedEmbedder = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2');
	return cachedEmbedder;
}

function cosineSimilarity(a, b) {
	let dot = 0, na = 0, nb = 0;
	for (let i = 0; i < a.length; i++) { dot += a[i] * b[i]; na += a[i] * a[i]; nb += b[i] * b[i]; }
	return dot / (Math.sqrt(na) * Math.sqrt(nb) || 1);
}

async function analyzeWithLocalEmbeddings({ resumeText, jobDescription, company }) {
	try {
		const embedder = await getLocalEmbedder();
		const [resEmb, jdEmb] = await Promise.all([
			embedder(resumeText, { pooling: 'mean', normalize: true }),
			embedder(jobDescription, { pooling: 'mean', normalize: true }),
		]);
		const vectorA = resEmb?.data || resEmb?.[0]?.data || resEmb;
		const vectorB = jdEmb?.data || jdEmb?.[0]?.data || jdEmb;
		if (!vectorA || !vectorB) throw new Error('Embedding failed');
		const sim = cosineSimilarity(vectorA, vectorB);
		const match = Math.round(Math.max(0, Math.min(100, (sim * 100))));

		// Generate keyword-based strengths/gaps using heuristic tokens
		const heur = computeHeuristicAnalysis({ resumeText, jobDescription, company });
		return { ...heur, match_score: match };
	} catch (err) {
		return null;
	}
}

const Analyze = () => {
	const [resumeText, setResumeText] = useState('');
	const [jobDescription, setJobDescription] = useState('');
	const [company, setCompany] = useState('');
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const [result, setResult] = useState(null);
	const [dragActive, setDragActive] = useState(false);

	const openRouterKey = useOpenRouter();

	const canAnalyze = useMemo(() => {
		return (resumeText.trim().length > 40) && (jobDescription.trim().length > 20);
	}, [resumeText, jobDescription]);

	const handleFile = async (file) => {
		setError('');
		if (!file) return;
		try {
			if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
				const text = await extractTextFromPdf(file);
				if (!text) throw new Error('Could not read text from PDF.');
				setResumeText((prev) => (prev ? prev + '\n\n' : '') + text);
				return;
			}
			if (file.type === 'text/plain' || /\.txt$/i.test(file.name)) {
			const text = await readTextFromFile(file);
			setResumeText((prev) => (prev ? prev + '\n\n' : '') + (text || ''));
			return;
			}
			setError('Unsupported file. Please upload a .pdf or .txt file.');
		} catch (e) {
			setError(e?.message || 'Failed to process the file.');
		}
	};

	const onDragOver = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(true);
	};

	const onDragLeave = (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(false);
	};

	const onDrop = async (e) => {
		e.preventDefault();
		e.stopPropagation();
		setDragActive(false);
		const file = e.dataTransfer?.files?.[0];
		if (file) {
			await handleFile(file);
		}
	};

	const handleAnalyze = async () => {
		setLoading(true);
		setError('');
		setResult(null);
		try {
			let analysis;
			// Prefer free local embeddings first
			analysis = await analyzeWithLocalEmbeddings({ resumeText, jobDescription, company });
			// Then optionally try Puter.js or OpenRouter for richer output
			if (!analysis) {
				analysis = await analyzeWithPuterIfAvailable({ resumeText, jobDescription, company });
			}
			if (!analysis && openRouterKey) {
				analysis = await analyzeWithOpenRouter({
					resumeText,
					jobDescription,
					company,
					apiKey: openRouterKey,
				});
			} else if (!analysis) {
				analysis = computeHeuristicAnalysis({ resumeText, jobDescription, company });
			}
			setResult(analysis);
		} catch (e) {
			setError(e?.message || 'Something went wrong while analyzing.');
		} finally {
			setLoading(false);
		}
	};

	// Derived keyword match proxy for a secondary progress bar
	const keywordMatch = useMemo(() => {
		if (!result) return 0;
		const total = (result.strengths?.length || 0) + (result.gaps?.length || 0);
		return Math.round(((result.strengths?.length || 0) / Math.max(1, total)) * 100);
	}, [result]);

	// Simple SVG radial gauge
	const Gauge = ({ value }) => {
		const clamped = Math.max(0, Math.min(100, Number(value || 0)));
		const radius = 56;
		const circumference = 2 * Math.PI * radius;
		const offset = circumference - (clamped / 100) * circumference;
		return (
			<svg width="140" height="140" viewBox="0 0 140 140" className="drop-shadow-sm">
				<circle cx="70" cy="70" r={radius} stroke="#e5e7eb" strokeWidth="10" fill="none" />
				<circle
					cx="70"
					cy="70"
					r={radius}
					stroke="#27e3e3"
					strokeWidth="10"
					fill="none"
					strokeLinecap="round"
					style={{ strokeDasharray: circumference, strokeDashoffset: offset, transition: 'stroke-dashoffset 600ms ease-in-out' }}
				/>
				<text x="70" y="75" textAnchor="middle" className="fill-black" fontSize="22" fontWeight="700">{clamped}%</text>
			</svg>
		);
	};

	return (
		<div className="min-h-screen bg-gradient-to-b from-[#27e3e3] to-[#aef7f7] pt-24 pb-16">
			<div className="max-w-6xl mx-auto px-4">
				<div className="mb-8 text-center">
					<div className="inline-flex items-center gap-2 bg-white/70 text-black px-4 py-1 rounded-full text-sm font-medium shadow-sm">
						<Sparkles className="w-4 h-4" />
						AI-Powered Resume Analysis
					</div>
					<h1 className="mt-4 text-4xl md:text-5xl font-extrabold text-black tracking-tight">Transform Your Resume</h1>
					<p className="mt-2 text-black/70">Upload your resume, add the job and company, and get instant tailored feedback.</p>
				</div>

				<div className="grid lg:grid-cols-2 gap-6">
					{/* Input Card */}
					<div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 space-y-6 border border-white/60">
						<div className="flex items-center justify-between">
							<div className="flex items-center gap-2 text-black font-semibold">
								<FileText className="w-5 h-5" />
								<span>Resume</span>
							</div>
							<label className="cursor-pointer inline-flex items-center gap-2 text-sm text-black/70 hover:text-black">
								<UploadCloud className="w-4 h-4" />
								<span>Choose file</span>
								<input type="file" accept=".txt,.pdf" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" />
							</label>
						</div>

						<div
							onDragOver={onDragOver}
							onDragLeave={onDragLeave}
							onDrop={onDrop}
							className={`w-full p-6 rounded-xl border-2 ${dragActive ? 'border-[#27e3e3] bg-[#ecffff]' : 'border-dashed border-gray-300'} text-center text-sm text-gray-600`}
						>
							<div className="flex items-center justify-center gap-2 text-black/70">
								<UploadCloud className="w-5 h-5" />
								<span>Drag and drop a .pdf or .txt resume here</span>
							</div>
						</div>

						<textarea
							rows="8"
							placeholder="Paste your resume text here"
							className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
							value={resumeText}
							onChange={(e) => setResumeText(e.target.value)}
						/>
						<p className="text-xs text-black/60">Tip: Upload .pdf or .txt, or paste clean text from your resume.</p>

						<div>
							<label className="flex items-center gap-2 text-sm font-medium text-black mb-2"><Bot className="w-4 h-4" /> Job Description</label>
							<textarea
								rows="6"
								placeholder="Paste the job description here"
								className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
								value={jobDescription}
								onChange={(e) => setJobDescription(e.target.value)}
							/>
						</div>

						<div>
							<label className="flex items-center gap-2 text-sm font-medium text-black mb-2"><Building2 className="w-4 h-4" /> Company (name or notes)</label>
							<input
								type="text"
								placeholder="e.g., Acme Corp — fintech, customer-obsessed, fast-paced"
								className="w-full p-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#27e3e3] focus:border-transparent"
								value={company}
								onChange={(e) => setCompany(e.target.value)}
							/>
						</div>

						{error && (
							<div className="p-3 rounded-md bg-red-50 text-red-700 text-sm flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> {error}</div>
						)}

						<div className="flex justify-between items-center">
							<div className="text-xs text-black/60">
								{openRouterKey ? 'AI mode: OpenRouter' : 'AI key not set — using heuristic mode'}
							</div>
							<button
								disabled={!canAnalyze || loading}
								onClick={handleAnalyze}
								className="px-6 py-2 rounded-full bg-black text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-black/90"
							>
								{loading ? 'Analyzing…' : 'Analyze'}
							</button>
						</div>
					</div>

					{/* Results Card */}
					<div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 border border-white/60">
						<div className="flex items-center gap-2 text-black font-semibold mb-4">
							<Sparkles className="w-5 h-5" />
							<span>Analysis Results</span>
						</div>

						{!result ? (
							<div className="text-black/60 text-sm">
								Run an analysis to see your match score, strengths, gaps, and tailored tips here.
							</div>
						) : (
							<div className="space-y-6">
								<div className="grid sm:grid-cols-[160px,1fr] gap-6 items-center">
									<div className="flex items-center justify-center">
										<Gauge value={result.match_score} />
									</div>
									<div>
										<div className="mb-3">
											<div className="flex justify-between text-sm text-black/70 mb-1"><span>ATS Compatibility</span><span>{result.match_score}%</span></div>
											<div className="w-full bg-gray-200 rounded-full h-2">
												<div className="h-2 rounded-full" style={{ width: `${Math.max(0, Math.min(100, Number(result.match_score ?? 0)))}%`, background: 'linear-gradient(90deg,#27e3e3,#15b9b9)' }} />
											</div>
										</div>
										<div>
											<div className="flex justify-between text-sm text-black/70 mb-1"><span>Keyword Match</span><span>{keywordMatch}%</span></div>
											<div className="w-full bg-gray-200 rounded-full h-2">
												<div className="h-2 rounded-full" style={{ width: `${keywordMatch}%`, background: 'linear-gradient(90deg,#7cf5f5,#27e3e3)' }} />
											</div>
										</div>
									</div>
								</div>

								<div className="grid md:grid-cols-2 gap-6">
									<div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
										<h3 className="text-lg font-semibold text-black mb-3">Strengths</h3>
										{(result.strengths || []).length === 0 ? (
											<p className="text-black/60 text-sm">No strong overlaps detected.</p>
										) : (
											<div className="flex flex-wrap gap-2">
												{result.strengths.map((s, i) => (
													<span key={`s-${i}`} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#ecffff] text-black text-sm border border-[#c6f7f7]"><CheckCircle2 className="w-4 h-4 text-[#27e3e3]" />{s}</span>
												))}
											</div>
										)}
									</div>

									<div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
										<h3 className="text-lg font-semibold text-black mb-3">Gaps</h3>
										{(result.gaps || []).length === 0 ? (
											<p className="text-black/60 text-sm">No major gaps detected.</p>
										) : (
											<div className="flex flex-wrap gap-2">
												{result.gaps.map((g, i) => (
													<span key={`g-${i}`} className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-sm border border-rose-100"><AlertTriangle className="w-4 h-4" />{g}</span>
												))}
											</div>
										)}
									</div>
								</div>

								<div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
									<div className="flex items-center justify-between mb-2">
										<h3 className="text-lg font-semibold text-black">Tailored Summary</h3>
										<button
											className="inline-flex items-center gap-2 text-sm px-3 py-1 rounded-full bg-black text-white hover:bg-black/90"
											onClick={() => navigator.clipboard.writeText(result.tailored_summary || '')}
										>
											<Copy className="w-4 h-4" /> Copy
										</button>
									</div>
									<p className="text-black/80 leading-relaxed whitespace-pre-wrap">{result.tailored_summary}</p>
								</div>

								<div className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm">
									<h3 className="text-lg font-semibold text-black mb-3">Optimization Tips</h3>
									<ul className="space-y-2">
										{(result.optimization_tips || []).map((t, i) => (
											<li key={`t-${i}`} className="flex items-start gap-2 text-black/80">
												<CheckCircle2 className="w-5 h-5 text-[#27e3e3] mt-0.5" />
												<span>{t}</span>
											</li>
										))}
									</ul>
								</div>
							</div>
						)}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Analyze;


