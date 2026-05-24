import { useEffect, useRef, useState } from 'react';
import { Topbar } from '../Topbar';
import { Pill } from '../ui';
import { Icon } from '../Icon';
import { REGIONS } from '../../lib/regions';
import type { Region } from '../../lib/types';

interface Props {
	keyword: string;
	setKeyword: (v: string) => void;
	region: Region;
	setRegion: (r: Region) => void;
	examples: string[];
	onAnalyze: () => void;
	onPick: (kw: string) => void;
}

/** Idle (default) state of the keyword page — hero + search + featurettes. */
export function KeywordHero({
	keyword,
	setKeyword,
	region,
	setRegion,
	examples,
	onAnalyze,
	onPick,
}: Props) {
	return (
		<>
			<Topbar
				right={
					<>
						<Pill>SERP API · ready</Pill>
						<Pill ghost noDot>
							42 of 100 free queries
						</Pill>
					</>
				}
			/>

			<div className='px-8 pt-20 pb-10 flex flex-col items-center text-center'>
				<div
					className="inline-flex items-center gap-2 font-mono text-[11px] text-muted
                        uppercase tracking-wider whitespace-nowrap mb-5.5
                        before:content-[''] before:w-5 before:h-px before:bg-line-strong
                        after:content-[''] after:w-5 after:h-px after:bg-line-strong"
				>
					step 01 — what's the page
				</div>

				<h1
					className='m-0 mb-3.5 max-w-[720px] text-ink text-balance
                       text-[clamp(40px,5vw,56px)] font-semibold tracking-tight3
                       leading-[1.04]'
				>
					What are you writing about?
				</h1>
				<p className='m-0 mb-9 max-w-[540px] text-base text-muted leading-relaxed'>
					Drop in a keyword. Ranklens reads the top organic results,
					distills the common shape, and tells you what readers (and
					Google) expect.
				</p>

				<SearchBar
					keyword={keyword}
					setKeyword={setKeyword}
					region={region}
					setRegion={setRegion}
					onSubmit={onAnalyze}
				/>

				<div className='flex flex-wrap gap-1.5 justify-center mt-4.5 max-w-[700px]'>
					<span className='font-mono text-[11px] text-muted-2 mr-1 self-center'>
						try
					</span>
					{examples.map((e) => (
						<button
							key={e}
							onClick={() => onPick(e)}
							className='text-[12.5px] px-2.5 py-1 border border-line rounded-full
                         bg-surface-2 text-ink-2 cursor-pointer whitespace-nowrap
                         hover:border-accent hover:text-accent transition-colors'
						>
							{e}
						</button>
					))}
				</div>

				<div className='grid grid-cols-3 w-full max-w-[920px] mt-18 border-t border-line'>
					<Featurette
						n='01 / Pulls SERP'
						t='Read the SERP, not your gut'
						b='Top 10 organic results, scraped and normalized.'
					/>
					<Featurette
						n='02 / Explainable'
						t='Every score has a source'
						b="Hover any number to see the SERP frequency it's based on."
					/>
					<Featurette
						n='03 / Stay in voice'
						t='No rewrites, no slop'
						b='Ranklens points out gaps — you write the prose.'
						last
					/>
				</div>
			</div>
		</>
	);
}

interface SearchBarProps {
	keyword: string;
	setKeyword: (v: string) => void;
	region: Region;
	setRegion: (r: Region) => void;
	onSubmit: () => void;
}

function SearchBar({
	keyword,
	setKeyword,
	region,
	setRegion,
	onSubmit,
}: SearchBarProps) {
	return (
		<div
			className='w-full max-w-[640px] bg-surface-2 border border-line rounded-[10px]
                 p-1.5 grid items-stretch gap-1 transition-colors
                 focus-within:border-accent
                 focus-within:[box-shadow:0_0_0_4px_color-mix(in_oklab,var(--accent)_18%,transparent)]'
			style={{ gridTemplateColumns: 'auto 1fr auto auto' }}
		>
			<span className='px-1 pl-3.5 inline-flex items-center text-muted-2'>
				<Icon name='search' size={15} />
			</span>
			<input
				type='text'
				placeholder='e.g. how to optimize postgres queries'
				value={keyword}
				onChange={(e) => setKeyword(e.target.value)}
				onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
				autoFocus
				className='border-0 bg-transparent px-2.5 py-3 text-[15px] outline-none
                   text-ink placeholder:text-muted-2 min-w-0'
			/>
			<RegionPicker region={region} setRegion={setRegion} />
			<button
				onClick={onSubmit}
				disabled={!keyword.trim()}
				className='inline-flex items-center self-center gap-2 px-4.5 h-10 rounded-md
                   bg-accent text-white text-[13.5px] font-medium border-0
                   cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed
                   hover:brightness-110 transition'
			>
				Analyze
				<Icon name='arrow-right' size={13} />
			</button>
		</div>
	);
}

interface RegionPickerProps {
	region: Region;
	setRegion: (r: Region) => void;
}

/**
 * Dropdown for picking the SERP region. Click-outside closes; a tiny text
 * filter sits at the top of the panel so the 20+ entry list stays usable.
 */
function RegionPicker({ region, setRegion }: RegionPickerProps) {
	const [open, setOpen] = useState(false);
	const [query, setQuery] = useState('');
	const wrapRef = useRef<HTMLDivElement>(null);

	useEffect(() => {
		if (!open) return;
		const onDown = (e: MouseEvent) => {
			if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
		};
		const onKey = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setOpen(false);
		};
		document.addEventListener('mousedown', onDown);
		document.addEventListener('keydown', onKey);
		return () => {
			document.removeEventListener('mousedown', onDown);
			document.removeEventListener('keydown', onKey);
		};
	}, [open]);

	const q = query.trim().toLowerCase();
	const filtered = q
		? REGIONS.filter(
				(r) =>
					r.label.toLowerCase().includes(q) ||
					r.code.toLowerCase().includes(q),
			)
		: REGIONS;

	return (
		<div ref={wrapRef} className='relative'>
			<button
				type='button'
				onClick={() => setOpen((o) => !o)}
				aria-haspopup='listbox'
				aria-expanded={open}
				className='inline-flex items-center gap-1.5 px-3 h-full rounded-md
                   bg-transparent text-[13px] text-ink-2 cursor-pointer border-0
                   hover:bg-surface-3 whitespace-nowrap'
			>
				<span aria-hidden='true' className='text-[15px] leading-none'>
					{region.flag}
				</span>
				{region.code}
				<span className='text-muted-2'>
					<Icon name='chevron' size={11} />
				</span>
			</button>

			{open && (
				<div
					className='absolute right-0 top-[calc(100%+6px)] z-30 w-[260px]
                     bg-surface border border-line rounded-md
                     [box-shadow:0_10px_30px_-10px_rgb(0_0_0/_0.6)]
                     flex flex-col overflow-hidden'
					role='listbox'
				>
					<div className='p-1.5 border-b border-line'>
						<input
							type='text'
							value={query}
							onChange={(e) => setQuery(e.target.value)}
							placeholder='Search countries…'
							autoFocus
							className='w-full bg-surface-2 border border-line rounded
                         px-2.5 py-1.5 text-[12.5px] outline-none
                         text-ink placeholder:text-muted-2
                         focus:border-accent'
						/>
					</div>
					<div className='rl-scroll max-h-[280px] overflow-y-auto py-1'>
						{filtered.length === 0 ? (
							<div className='px-3 py-2 text-[12.5px] text-muted-2 font-mono'>
								no matches
							</div>
						) : (
							filtered.map((r) => {
								const active = r.code === region.code;
								return (
									<button
										key={r.code}
										type='button'
										onClick={() => {
											setRegion(r);
											setOpen(false);
											setQuery('');
										}}
										aria-selected={active}
										className={`w-full grid items-center gap-2.5 px-3 py-1.5
                                bg-transparent border-0 cursor-pointer text-left
                                hover:bg-surface-2 ${active ? 'text-ink' : 'text-ink-2'}`}
										style={{
											gridTemplateColumns:
												'auto 1fr auto',
										}}
									>
										<span
											aria-hidden='true'
											className='text-[15px] leading-none'
										>
											{r.flag}
										</span>
										<span className='text-[12.5px] truncate'>
											{r.label}
										</span>
										<span className='font-mono text-[10.5px] text-muted-2'>
											{r.code}
										</span>
									</button>
								);
							})
						)}
					</div>
				</div>
			)}
		</div>
	);
}

function Featurette({
	n,
	t,
	b,
	last,
}: {
	n: string;
	t: string;
	b: string;
	last?: boolean;
}) {
	return (
		<div
			className={`py-5.5 px-7 text-left ${last ? '' : 'border-r border-line'}`}
		>
			<div className='font-mono text-[11px] text-accent tracking-wider mb-2.5'>
				{n}
			</div>
			<div className='text-[14px] font-medium text-ink mb-1 tracking-tight'>
				{t}
			</div>
			<div className='text-[12.5px] text-muted leading-relaxed'>{b}</div>
		</div>
	);
}
