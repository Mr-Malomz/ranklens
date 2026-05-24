import type { ReactNode } from 'react';
import { Topbar } from '../Topbar';
import { Pill, Button } from '../ui';
import { Icon } from '../Icon';
import type {
	RanklensData,
	Intent,
	WordCountRange,
	OutlineItem,
	Term,
	ReaderQuestion,
	SerpResult,
} from '../../lib/types';

interface Props {
	data: RanklensData;
	keyword: string;
	onContinue: () => void;
	onRestart: () => void;
}

/**
 * Long-scroll results page — one section per major insight. Each section
 * shares the same heading shape (tag · title · meta) for visual rhythm.
 */
export function KeywordResults({
	data,
	keyword,
	onContinue,
	onRestart,
}: Props) {
	return (
		<>
			<Topbar
				crumbs={<span className='text-ink truncate'>"{keyword}"</span>}
				right={<Pill>10 results · {data.fetchedSeconds}s</Pill>}
			/>

			<header
				className='px-8 pt-6 pb-5 border-b border-line
                         flex items-end justify-between gap-6'
			>
				<div>
					<h2 className='m-0 mb-2 text-3xl font-semibold tracking-tight2 leading-tight'>
						<span className='text-muted font-normal'>
							analysis of{' '}
						</span>
						<span className='text-ink'>"{keyword}"</span>
					</h2>
					<div className='flex gap-4.5 font-mono text-[11.5px] text-muted'>
						<span>
							region{' '}
							<b className='text-ink-2 font-medium'>
								{data.region.flag} {data.region.code}
							</b>
						</span>
						<span>
							<b className='text-ink-2 font-medium'>
								{data.resultsAnalyzed}
							</b>{' '}
							organic results
						</span>
						<span>
							analyzed in{' '}
							<b className='text-ink-2 font-medium'>
								{data.fetchedSeconds}s
							</b>
						</span>
						<span className='text-good'>● cache hot</span>
					</div>
				</div>
				<div className='flex gap-1.5'>
					<Button onClick={onRestart}>
						<Icon name='refresh' size={12} /> New
					</Button>
					<Button>
						<Icon name='share' size={12} /> Export
					</Button>
					<Button variant='primary' onClick={onContinue}>
						Score draft <Icon name='arrow-right' size={12} />
					</Button>
				</div>
			</header>

			<Section
				tag='01 · INTENT'
				title='Search intent'
				meta='primary + secondary'
			>
				<IntentGrid intent={data.intent} wordCount={data.wordCount} />
			</Section>

			<Section
				tag='02 · OUTLINE'
				title='Suggested outline'
				meta='common across SERP'
			>
				<OutlineList outline={data.outline} />
			</Section>

			<Section
				tag='03 · TERMS'
				title='Terms to include'
				meta='ranked by importance'
			>
				<TermsCloud terms={data.terms} />
			</Section>

			<Section
				tag='04 · QUESTIONS'
				title='Questions readers ask'
				meta='inferred from content'
			>
				<QuestionsList questions={data.questions} />
			</Section>

			<Section
				tag='05 · SOURCES'
				title='Top 10 organic'
				meta='ordered by SERP rank'
			>
				<SerpTable results={data.serpResults} />
			</Section>

			<div
				className='sticky bottom-0 z-[18] flex items-center justify-between
                      px-8 py-3.5 border-t border-line backdrop-blur'
				style={{
					background:
						'color-mix(in oklab, var(--bg) 92%, transparent)',
				}}
			>
				<div className='font-mono text-[12px] text-muted'>
					<b className='text-ink-2 font-medium'>Ready.</b> Next: paste
					your draft to see how it stacks up.
				</div>
				<div className='flex gap-1.5'>
					<Button>
						<Icon name='doc' size={12} /> Save analysis
					</Button>
					<Button variant='primary' onClick={onContinue}>
						Score my draft <Icon name='arrow-right' size={12} />
					</Button>
				</div>
			</div>
		</>
	);
}

/* ─── Section wrapper ────────────────────────────────────────────────── */

interface SectionProps {
	tag: string;
	title: string;
	meta: string;
	children: ReactNode;
}
function Section({ tag, title, meta, children }: SectionProps) {
	return (
		<section className='px-8 py-7 border-b border-line'>
			<div className='flex items-baseline justify-between gap-4 mb-4.5'>
				<div className='flex items-baseline gap-3.5'>
					<h3
						className='m-0 font-mono text-[11px] uppercase tracking-widest
                         text-muted font-semibold'
					>
						{tag}
					</h3>
					<span className='text-[18px] font-semibold text-ink tracking-tight'>
						{title}
					</span>
				</div>
				<span className='font-mono text-[11px] text-muted-2'>
					{meta}
				</span>
			</div>
			{children}
		</section>
	);
}

/* ─── Intent + word count ────────────────────────────────────────────── */

function IntentGrid({
	intent,
	wordCount,
}: {
	intent: Intent;
	wordCount: WordCountRange;
}) {
	return (
		<div
			className='grid gap-5'
			style={{ gridTemplateColumns: '1.4fr 1fr' }}
		>
			<div>
				<div className='flex items-center gap-3.5 flex-wrap mb-3.5'>
					<span
						className='inline-flex items-center gap-2 px-3 py-1.5 pl-2
                           bg-accent-tint border border-accent-tint-2 text-accent-ink
                           rounded-full text-[12.5px] font-medium'
					>
						<span className='w-1.5 h-1.5 rounded-full bg-accent' />
						{intent.primary}
					</span>
					<span className='text-muted-2 font-mono'>+</span>
					<span
						className='inline-flex items-center gap-2 px-3 py-1.5 pl-2
                           bg-surface-2 border border-line text-ink-2
                           rounded-full text-[12.5px] font-medium'
					>
						<span className='w-1.5 h-1.5 rounded-full bg-muted' />
						{intent.secondary}
					</span>
				</div>
				<p className='m-0 text-[14px] text-ink-2 leading-relaxed max-w-[600px]'>
					{intent.explanation}
				</p>
				<div className='flex flex-wrap gap-1.5 mt-3'>
					{intent.tags.map((t) => (
						<span
							key={t}
							className='font-mono text-[11px] text-ink-2
                                     px-2 py-0.5 rounded bg-surface-2'
						>
							{t}
						</span>
					))}
				</div>
			</div>
			<WordCountCard wc={wordCount} />
		</div>
	);
}

function WordCountCard({ wc }: { wc: WordCountRange }) {
	const span = wc.max - wc.min;
	const medianPct = ((wc.median - wc.min) / span) * 100;
	return (
		<div className='bg-surface border border-line rounded-lg p-4.5'>
			<div className='font-mono text-[10px] text-muted-2 uppercase tracking-widest mb-2'>
				word count · observed range
			</div>
			<div className='flex items-baseline gap-2'>
				<span
					className='text-[44px] font-semibold tracking-tight3 leading-none
                         tabular-nums text-ink'
				>
					{wc.median.toLocaleString()}
				</span>
				<span className='font-mono text-[12px] text-muted'>
					words · median
				</span>
			</div>
			<div className='relative h-7 mt-4 bg-surface-2 border border-line rounded'>
				<div
					className='absolute inset-0'
					style={{
						background:
							'linear-gradient(90deg, transparent 0%, color-mix(in oklab, var(--accent) 35%, transparent) 50%, transparent 100%)',
					}}
				/>
				<div
					className='rl-wc-median'
					style={{ left: `${medianPct}%` }}
					data-label='median'
				/>
			</div>
			<div className='flex justify-between font-mono text-[11px] text-muted mt-1.5'>
				<span>{wc.min.toLocaleString()}</span>
				<span>{wc.max.toLocaleString()}</span>
			</div>
		</div>
	);
}

/* ─── Outline list ───────────────────────────────────────────────────── */

function OutlineList({ outline }: { outline: OutlineItem[] }) {
	return (
		<div className='font-mono text-[13px] flex flex-col'>
			{outline.map((it, i) => (
				<div
					key={i}
					className='grid items-center gap-3.5 py-2.5 border-t border-dashed border-line first:border-t-0'
					style={{ gridTemplateColumns: '32px 56px 1fr 80px 60px' }}
				>
					<span className='text-muted-2'>
						{String(i + 1).padStart(2, '0')}
					</span>
					<span className='text-accent font-medium'>{it.level}</span>
					<span className='text-ink font-sans'>{it.text}</span>
					<span className='flex items-center gap-1.5 text-[11px] text-muted'>
						<span className='flex-1 h-1 bg-surface-3 rounded overflow-hidden'>
							<span
								className='block h-full bg-accent'
								style={{ width: `${it.coverage * 100}%` }}
							/>
						</span>
					</span>
					<span className='text-muted text-right text-[11.5px]'>
						{it.freq}
					</span>
				</div>
			))}
		</div>
	);
}

/* ─── Terms cloud ────────────────────────────────────────────────────── */

function TermsCloud({ terms }: { terms: Term[] }) {
	const tone = (cat: 1 | 2 | 3) =>
		cat === 1
			? 'bg-accent-tint border-accent-tint-2 text-accent-ink'
			: cat === 2
				? 'border-good text-good' + ' bg-good-tint/60'
				: 'border-warn text-warn' + ' bg-warn-tint/60';

	return (
		<>
			<div className='flex flex-wrap gap-1.5 leading-loose'>
				{terms.map((t) => (
					<span
						key={t.word}
						className={`font-mono inline-flex items-baseline gap-1.5
                        px-2.5 py-1 pl-2.5 rounded border cursor-default
                        transition-colors hover:border-line-strong ${tone(t.cat)}`}
					>
						{t.word}
						<span className='text-[10.5px] text-muted-2 px-1 rounded bg-bg'>
							{t.freq}
						</span>
					</span>
				))}
			</div>
			<div className='flex gap-3.5 mt-3.5 font-mono text-[11px] text-muted'>
				<span>
					<i className='inline-block w-2 h-2 rounded-sm bg-accent mr-1.5 align-[1px]' />{' '}
					core
				</span>
				<span>
					<i className='inline-block w-2 h-2 rounded-sm bg-good   mr-1.5 align-[1px]' />{' '}
					supporting
				</span>
				<span>
					<i className='inline-block w-2 h-2 rounded-sm bg-warn   mr-1.5 align-[1px]' />{' '}
					use sparingly
				</span>
			</div>
		</>
	);
}

/* ─── Reader questions ───────────────────────────────────────────────── */

function QuestionsList({ questions }: { questions: ReaderQuestion[] }) {
	return (
		<div className='flex flex-col'>
			{questions.map((q, i) => (
				<div
					key={i}
					className='grid items-center gap-3.5 py-2.5 border-t border-dashed border-line first:border-t-0'
					style={{ gridTemplateColumns: '28px 1fr 60px' }}
				>
					<span className='font-mono text-[12px] text-muted-2'>
						{String(i + 1).padStart(2, '0')}
					</span>
					<span className='text-[14px] text-ink'>{q.q}</span>
					<span className='font-mono text-[11px] text-muted text-right'>
						{q.src}
					</span>
				</div>
			))}
		</div>
	);
}

/* ─── SERP table ─────────────────────────────────────────────────────── */

function SerpTable({ results }: { results: SerpResult[] }) {
	return (
		<table className='w-full border-collapse'>
			<thead>
				<tr className='text-left font-mono'>
					<th
						className='px-3 py-2.5 text-[10px] uppercase tracking-wider font-medium
                         text-muted border-b border-line w-10'
					>
						#
					</th>
					<th
						className='px-3 py-2.5 text-[10px] uppercase tracking-wider font-medium
                         text-muted border-b border-line'
					>
						Domain
					</th>
					<th
						className='px-3 py-2.5 text-[10px] uppercase tracking-wider font-medium
                         text-muted border-b border-line'
					>
						Title
					</th>
					<th
						className='px-3 py-2.5 text-[10px] uppercase tracking-wider font-medium
                         text-muted border-b border-line text-right w-[110px]'
					>
						Words
					</th>
				</tr>
			</thead>
			<tbody>
				{results.map((r, i) => (
					<tr key={r.domain} className='hover:bg-surface-2'>
						<td className='px-3 py-2.5 font-mono text-[12px] text-muted-2 border-b border-dashed border-line'>
							{String(i + 1).padStart(2, '0')}
						</td>
						<td className='px-3 py-2.5 font-mono text-[12px] text-accent border-b border-dashed border-line'>
							{r.domain}
						</td>
						<td className='px-3 py-2.5 text-[12px] text-ink border-b border-dashed border-line'>
							{r.title}
						</td>
						<td className='px-3 py-2.5 font-mono text-[12px] text-ink-2 text-right border-b border-dashed border-line'>
							{r.words.toLocaleString()}
						</td>
					</tr>
				))}
			</tbody>
		</table>
	);
}
