import { TeaserAnimation } from "./TeaserAnimation";
import { DemoPlayer } from "./DemoPlayer";
import { AmbientWaves } from "./AmbientWaves";
import { ScalingAnimation } from "./ScalingAnimation";
import { LambdaMark } from "./LambdaMark";
import { BibTeX } from "./BibTeX";
import { ResourceIcon } from "./ResourceIcon";
import { HeroMotion } from "./HeroMotion";
import { HumanVerseAnimation } from "./HumanVerseAnimation";
import { HeroReport } from "./HeroReport";
import { PageTransitions } from "./PageTransitions";
import { ZeroTransfer } from "./ZeroTransfer";
import { ablations, demoScenes, results, type DemoVideo } from "./research";

const stages = [
  { number: "I", title: "Learn interaction", text: "Pretrain on seven egocentric human datasets to learn object interaction and articulated hand motion across diverse activities.", detail: "Egocentric Hand-Motion Pre-training", color: "lavender" },
  { number: "II", title: "Learn coordination", text: "Mid-train on robot-aligned whole-body human data from HumanVerse. The robot-aligned data pipeline converts human demonstrations into the downstream robot observation and action spaces.", detail: "Robot-Aligned Whole-body Human Mid-training", color: "purple" },
  { number: "III", title: "Ground in the robot", text: "Post-train with task-aligned human and native robot demonstrations, grounding shared representations in executable humanoid actions.", detail: "Robot Post-training", color: "orange" },
];

function PaperFigure({ name, alt, caption, width, height, version }: { name: string; alt: string; caption: string; width: number; height: number; version?: string }) {
  const imageUrl = `/figures/${name}.webp${version ? `?v=${version}` : ""}`;
  return (
    <figure className="paper-figure">
      {/* Static, pre-compressed paper figures; preserve their native proportions. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={imageUrl} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

function Demo({ video, scene, index }: { video: DemoVideo; scene: string; index: number }) {
  return (
    <article className="demo-video" id={video.id}>
      <div className="demo-media">
        {video.videoSrc ? <DemoPlayer video={video} scene={scene} /> : (
          <div className="demo-placeholder" aria-label={`${scene}: ${video.title}, video coming soon`}>
            <span className="demo-placeholder-number" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <span>Video coming soon</span>
          </div>
        )}
      </div>
      <h4 className="demo-video-title">{video.title}</h4>
    </article>
  );
}

export default function Home() {
  return (
    <main id="main">
      <AmbientWaves />
      <PageTransitions />
      <a href="#overview" className="skip-link">Skip to research overview</a>
      <header className="site-header">
        <a className="brand lambda" href="#top" aria-label="Lambda zero home"><LambdaMark /></a>
        <nav aria-label="Primary navigation"><a href="#news">News</a><a href="#overview">Overview</a><a href="#demos">Demos</a><a href="#data">Data</a><a href="#training">Method</a><a href="#evaluation">Results</a></nav>
      </header>
      <section className="hero" id="top">
        <HeroReport />
        <span className="hero-video-anchor" id="report-video" aria-hidden="true" />
        <span className="hero-model-mark" aria-hidden="true">λ₀</span>
        <div className="hero-content">
          <h1><span className="hero-title">Scaling Open-World Egocentric Human Data <br />for Humanoid Loco-Manipulation</span></h1>
          <div className="hero-team" role="img" aria-label="Lambda-humanoid Team"><LambdaMark /><span aria-hidden="true">Team</span></div>
          <p className="hero-affiliation"><span className="affiliation-org">Alibaba Token Hub<img className="affiliation-logo" src="/figures/affiliations/tongyi.png" alt="Tongyi logo" width={28} height={28} /></span><span className="affiliation-and">and</span><span className="affiliation-org">Amap<img className="affiliation-logo" src="/figures/affiliations/amap.png" alt="Amap logo" width={28} height={28} /></span><span className="affiliation-group"><a href="https://www.alibabagroup.com/" target="_blank" rel="noreferrer"><img className="alibaba-logo" src="/figures/affiliations/alibaba.png" alt="Alibaba Group" width={124} height={16} /></a></span></p>
          <div className="hero-resources" role="group" aria-label="Research resources">
            <a className="resource-link resource-report" href="https://arxiv.org/pdf/2610.18950" target="_blank" rel="noreferrer"><ResourceIcon kind="report" /><span>Report</span><ResourceIcon kind="external" /></a>
            <a className="resource-link" href="https://github.com/LambdaHumanoid/openlambda" target="_blank" rel="noreferrer"><ResourceIcon kind="github" /><span>GitHub</span><ResourceIcon kind="external" /></a>
            <a className="resource-link resource-sample" href="https://huggingface.co/datasets/lambda-humanoid/HumanVerse-500-sample" target="_blank" rel="noreferrer"><span className="resource-huggingface" aria-hidden="true">🤗</span><span>Hugging Face</span><span className="sample-badge">Sample data</span><ResourceIcon kind="external" /></a>
            <a className="resource-link" href="#bibtex"><ResourceIcon kind="citation" /><span>BibTeX</span><ResourceIcon kind="chevron" /></a>
          </div>
          <div className="hero-actions"><a className="button quiet" href="#humanverse-gallery">Explore HumanVerse <span aria-hidden="true">↓</span></a><a className="button quiet" href="#demos">Explore the tasks <svg className="button-arrow" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"><path d="M12 5v14m-6-6 6 6 6-6" /></svg></a><a className="button quiet" href="#report-video">Watch video <span aria-hidden="true">↓</span></a></div>
        </div>
      </section>
      <section className="content-section news-section" id="news" aria-labelledby="news-heading">
        <h2 className="section-label" id="news-heading">News</h2>
        <ol className="news-list">
          <li className="news-item">
            <time dateTime="2026-12-19">2026.12.19</time>
            <div>
              <h3><a href="https://arxiv.org/abs/2610.18950" target="_blank" rel="noreferrer">λ₀</a> and <a href="https://arxiv.org/abs/2609.37181" target="_blank" rel="noreferrer">EgoHumanoid-V2</a> accepted to <a href="https://iclr.cc/Conferences/2027" target="_blank" rel="noreferrer">ICLR 2027 <span aria-hidden="true">↗</span></a></h3>
              <p>See you in California!</p>
            </div>
          </li>
          <li className="news-item">
            <time dateTime="2026-12-08">2026.12.08</time>
            <div>
              <h3>λ₀ ranks 3rd overall on <a href="https://locomanilab.github.io/leaderboard.html" target="_blank" rel="noreferrer">LocoManiLab <span aria-hidden="true">↗</span></a></h3>
              <p><strong>38.7% success</strong> across 234 tasks. Thanks to the LocoManiLab team for running the evaluation!</p>
            </div>
          </li>
          <li className="news-item">
            <time dateTime="2026-12-07">2026.12.07</time>
            <div>
              <h3>λ₀ ranks 1st on <a href="https://symbiosis-robotics.github.io/HUMANO/benchmark.html" target="_blank" rel="noreferrer">HUMANO Joint <span aria-hidden="true">↗</span></a></h3>
              <p>Leading both ID and OOD with <strong>38.1% ID / 22.6% OOD success</strong>, using one policy across all eight suites. Thanks to the HUMANO / Symbiosis Robotics team for running the evaluation!</p>
            </div>
          </li>
          <li className="news-item">
            <time dateTime="2026-11-26">2026.11.26</time>
            <div>
              <h3><a href="https://github.com/LambdaHumanoid/openlambda" target="_blank" rel="noreferrer">OpenLambda full release <span aria-hidden="true">↗</span></a></h3>
              <p>Training and inference code, human data collection and alignment tools, pretrained checkpoints, and the SIMPLE evaluation pipeline are now available.</p>
            </div>
          </li>
          <li className="news-item">
            <time dateTime="2026-11-11">2026.11.11</time>
            <div>
              <h3>Onboard SONIC deployment with <a href="https://github.com/LambdaHumanoid/OnboardMimic" target="_blank" rel="noreferrer">OnboardMimic <span aria-hidden="true">↗</span></a></h3>
              <p>Run SONIC directly on Unitree G1’s Jetson, with onboard deployment tools, desktop/mobile controls, and PICO whole-body teleoperation.</p>
            </div>
          </li>
        </ol>
      </section>
      <section className="thesis" id="overview">
        <div className="teaser-intro"><h2 className="section-label">Research overview</h2><p>HumanVerse pairs 500 hours of human activity with whole-body motion. Alignment and three-stage training turn that experience into humanoid loco-manipulation.</p></div>
        <TeaserAnimation />
      </section>
      <section className="content-section demos-section" id="demos">
        <div className="section-intro"><div><p className="section-label">Real-world demonstrations</p><h2>Move. Reach. Manipulate.</h2></div><p>Whole-body loco-manipulation across the laboratory, break room, and visitor center.</p></div>
        {demoScenes.filter(scene => scene.videos.some(video => video.videoSrc)).map(scene => (
          <section className="demo-scene" key={scene.id} aria-labelledby={`${scene.id}-heading`}>
            <div className="demo-scene-heading"><h3 id={`${scene.id}-heading`}>{scene.title}</h3></div>
            <div className={`demo-grid demo-grid-${scene.id}`} tabIndex={0} role="region" aria-label={`${scene.title} demonstration videos`}>
              {scene.videos.map((video, index) => <Demo key={video.id} video={video} scene={scene.title} index={index} />)}
            </div>
          </section>
        ))}
      </section>
      <ZeroTransfer />
      <section className="content-section data-section" id="data">
        <div className="section-intro"><div><p className="section-label">HumanVerse</p><h2>Capture the body.<br />Keep the context.</h2></div><p>500 hours of robot-free capture across open-world scenes and tasks, pairing egocentric video with synchronized whole-body and hand motion.</p></div>
        <HumanVerseAnimation />
        <p className="data-collection-contact"><small>For whole-body data collection requests, contact <a href="mailto:phys_ai_data@service.alibaba.com">phys_ai_data@service.alibaba.com</a>.</small></p>
        <div className="dataset-motion" id="humanverse-gallery"><HeroMotion /></div>
          <div className="dataset-motion dataset-retargeting"><HeroMotion comparison /></div>
        <div className="modality-columns"><article><h3>Egocentric vision</h3><p>A neck-mounted GoPro records first-person RGB at a height matched to the robot camera, retaining the objects and surroundings that give actions their context.</p></article><article><h3>24 body joints</h3><p>Wearable PICO tracking captures global displacement, posture, and coordinated body motion on a synchronized timeline.</p></article><article><h3>21 joints per hand</h3><p>Image-based hand reconstruction estimates articulated hand geometry, complementing directly tracked body motion.</p></article></div>
        <div className="data-note"><strong>Robot-Aligned Data Pipeline</strong><p>Observation alignment matches the egocentric camera to the robot view. For action-space alignment, the three steps below correct the human reference, fit a robot reference through whole-body IK and SONIC rollout, then refine motion with dynamics-aware optimization.</p></div>
        <PaperFigure name="alignment" version="20261012-alpha2" width={2242} height={857} alt="Three-stage alignment pipeline: human-reference alignment, robot-reference alignment, and dynamics-aware optimization" caption="The alignment pipeline turns human motion into robot-compatible motion through human-reference correction, robot-reference alignment, and dynamics-aware refinement." />
        <div className="data-note"><strong>Efficient Robot-Free Collection</strong><p>Estimated time per demo: approximately 70 s robot / 33 s human for whole-body manipulation, and 130 s robot / 25 s human for long-range loco-manipulation. Equal weighting gives approximately 100 s versus 29 s, or 3.4× collection throughput across these representative families.</p></div>
        <div className="data-note"><strong>Separate data for embodiment grounding.</strong><p>An additional 600 task-aligned human demonstrations—150 per task—are reserved for Stage III and excluded from the 500-hour mid-training pool. Sessions are split before temporal windows are constructed.</p></div>
      </section>
      <section className="content-section training-section" id="training">
        <div className="section-intro"><div><p className="section-label">The λ₀ training recipe</p><h2>From interaction priors<br />to humanoid actions.</h2></div><p>A shared vision–language backbone and action expert learn across human and robot data, while embodiment-specific interfaces preserve their different physical meanings.</p></div>
        <div className="pipeline">{stages.map(stage => <article className={`stage-card ${stage.color}`} key={stage.number}><div className="stage-topline"><span>Stage {stage.number} · {stage.detail}</span><i aria-hidden="true" /></div><h3>{stage.title}</h3><p>{stage.text}</p></article>)}</div>
        <PaperFigure name="training" version="c12bc09179" width={2856} height={900} alt="Updated three-stage training pipeline with egocentric hand-motion pretraining, whole-body human mid-training, and robot post-training" caption="The shared model learns from human interactions, whole-body motion, and embodiment-specific demonstrations." />
        <div className="deployment-note"><h3>At deployment</h3><p>The policy takes the robot’s camera image, language instruction, and proprioception. It predicts whole-body motion tokens and hand commands; SONIC executes the body motion. Human tracking is used during data collection, not at deployment.</p></div>
      </section>
      <section className="content-section results-section" id="evaluation">
        <div className="section-intro"><div><p className="section-label">Evaluation results</p><h2>Coordinated action.<br />Measurable progress.</h2></div><p>We report both completed tasks and milestone-weighted progress. The two metrics distinguish terminal success from useful partial execution.</p></div>
        <details className="research-details" open><summary>Robot hardware and evaluation scenes</summary><p>The Unitree G1 uses BrainCo Revo 2 hands and a head-mounted GoPro. PICO body tracking and HexaCercle M11 gloves provide teleoperation demonstrations, with SONIC translating whole-body motion into robot control.</p><PaperFigure name="evaluation" width={2400} height={816} alt="Teleoperation hardware, four real-world task sequences, and evaluation objects" caption="The paper’s hardware setup, task sequences, and robot-seen and robot-unseen objects." /></details>
        <div className="result-highlights"><article><strong>62.5<span>%</span></strong><h3>Real-world success</h3><p>25 of 40 trials completed; +22.5 percentage points over the strongest external baseline.</p></article><article><strong>80.4<span>%</span></strong><h3>Real-world progress</h3><p>Average over four tasks; +25.8 percentage points over the strongest external baseline.</p></article><article><strong>90.0<span>%</span></strong><h3>SIMPLE success</h3><p>Six core tasks, three difficulty levels, 180 trials. Uses the best recorded configuration per task.</p></article></div>
        <div className="comparison-heading"><h3>Real-world comparison</h3><p>Higher is better · four tasks, 40 trials per method</p></div>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Real-world results table"><table className="results-table"><caption className="sr-only">Real-world success and task progress</caption><thead><tr><th scope="col">Method</th><th scope="col">Success (%)</th><th scope="col">Task progress (%)</th></tr></thead><tbody>{results.map(row => <tr key={row.name} className={row.name === "λ₀ (Ours)" ? "ours" : undefined}><th scope="row">{row.name}</th>{(["success", "progress"] as const).map(metric => <td key={metric}><div className={`metric-cell ${metric}`}><span className="metric-track" aria-hidden="true"><i style={{ width: `${row[metric]}%` }} /></span><strong>{row[metric].toFixed(1)}</strong></div></td>)}</tr>)}</tbody></table></div>
        <details className="research-details"><summary>Training-stage ablations</summary><p>All variants retain vision–language initialization and Stage III. Removing Stage II causes a larger real-world success drop than removing Stage I.</p><div className="table-scroll" tabIndex={0} role="region" aria-label="Training-stage ablations table"><table className="results-table ablation-table"><caption className="sr-only">Real-world training-stage ablations</caption><thead><tr><th scope="col">Training recipe</th><th scope="col">Success (%)</th><th scope="col">Progress (%)</th></tr></thead><tbody>{ablations.map(row => <tr key={row.name} className={row.name === "Full recipe" ? "ours" : undefined}><th scope="row">{row.name}<small>{row.description}</small></th><td>{row.success.toFixed(1)}</td><td>{row.progress.toFixed(1)}</td></tr>)}</tbody></table></div></details>
      </section>
      <section className="content-section scaling-section" id="scaling">
        <div className="section-intro"><div><p className="section-label">Human Data Scaling</p><h2>More experience.<br />Lower validation loss.</h2></div><p>With a fixed 2B model and 100k Stage-II updates, nested human-data subsets let us study how data quantity changes learning.</p></div>
        <ScalingAnimation />
        <div className="scaling-findings"><article><h3>Two fixed holdouts</h3><p>From 5% to 100% data, minimum loss decreases by <strong>35.5%</strong> on the representative holdout and <strong>40.6%</strong> on the clean holdout. Both are disjoint from training sessions.</p></article><article><h3>Downstream task progress</h3><div className="endpoint-comparison"><div><span>No Stage II</span><strong>59.9<small>%</small></strong></div><span className="endpoint-gain">+20.5 pts</span><div><span>Full recipe</span><strong>80.4<small>%</small></strong></div></div><p>Intermediate scales reach 64.2%, 67.3%, 72.1%, and 76.4% task progress at 5%, 10%, 25%, and 50% Stage-II data, respectively. Robot demonstrations and the Stage-III training budget are fixed.</p></article></div>
      </section>
      <BibTeX />
      <footer><a className="footer-brand" href="#top" aria-label="Lambda zero home"><LambdaMark /></a><a className="footer-top" href="#top">Back to top ↑</a></footer>
    </main>
  );
}
