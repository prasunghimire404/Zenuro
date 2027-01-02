import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join } from 'node:path';
import sharp from 'sharp';

const from = join(import.meta.dir, '../docs');
const to = join(import.meta.dir, '../content/docs');
const blob = 'https://github.com/prasunghimire404/ZenuroPackage/blob/main/';

// Logo: one SVG in ../assets becomes the favicon, navbar logo and PNG sizes
const logo = join(import.meta.dir, '../assets/zenuron-logo.svg');
const web = join(import.meta.dir, '..');
mkdirSync(join(web, 'public/icons'), { recursive: true });
const svg = readFileSync(logo);
const appIcon = readFileSync(join(web, 'assets/zenuron-appicon-Dark.svg'));
writeFileSync(join(web, 'public/logo.svg'), svg);
writeFileSync(join(web, 'app/icon.svg'), appIcon);
for (const size of [32, 192, 512]) {
  await sharp(appIcon).resize(size, size).png().toFile(join(web, `public/icons/logo-${size}.png`));
}
await sharp(appIcon).resize(180, 180).png().toFile(join(web, 'app/apple-icon.png'));

// Per-package examples live beside the crates. The copy in ./examples is committed so CI can build the site.
const examples = join(web, 'examples');
const exampleSource = join(web, '../Zenuro/examples/packages/src/bin');
if (existsSync(exampleSource)) cpSync(exampleSource, examples, { recursive: true });

// The umbrella version is the same program, importing through `zenuro::prelude`.
// Only the math and stats items are not in the prelude.
const toUmbrella = (code: string) => 'use zenuro::prelude::*;\n' + code.replace(/\r\n/g, '\n')
  .replace(/^use zenuro_(?!math::|stats::)\w+::.*\n/gm, '')
  .replace(/\bzenuro_(math|stats)::/g, 'zenuro::$1::')
  .replace(/\bzenuro_core::Result\b/g, 'Result')
  // The prelude's `Result` takes one type, so name the standard one for boxed errors
  .replace(/-> Result<\(\), Box</g, '-> std::result::Result<(), Box<');
if (existsSync(exampleSource)) {
  const umbrella = join(web, '../Zenuro/examples/umbrella/src/bin');
  mkdirSync(umbrella, { recursive: true });
  for (const name of readdirSync(exampleSource)) {
    writeFileSync(join(umbrella, name), toUmbrella(readFileSync(join(exampleSource, name), 'utf8')));
  }
}

function exampleSection(crate: string) {
  const file = join(examples, crate + '.rs');
  if (!existsSync(file)) return '';
  const code = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').trimEnd();
  // The cargo add line is read from the code, so it always matches the imports
  const used = [...new Set(code.match(/\b(?:zenuro_\w+|serde_json|tokio)\b/g))]
    .map((name) => name === 'serde_json' ? name : name.replace(/_/g, '-'));
  const add = ['cargo add ' + used.filter((name) => name !== 'tokio').join(' ')];
  if (used.includes('tokio')) add.push('cargo add tokio --features full');
  const umbrellaAdd = ['cargo add zenuro' + (used.includes('serde_json') ? ' serde_json' : ''), ...add.slice(1)];
  // Neighbouring code blocks with the same tab name are shown together in one tab
  const variant = (tab: string, commands: string[], source: string) => [
    '```sh title="terminal" tab="' + tab + '" tab-group="crates"\n' + commands.join('\n') + '\n```',
    '```rust title="src/main.rs" tab="' + tab + '"\n' + source + '\n```',
    '```sh title="terminal" tab="' + tab + '"\ncargo run\n```'];
  return ['## Example', 'In a new project, add the dependencies, replace `src/main.rs` and run it.',
    ...variant('Individual packages', add, code),
    ...variant('Umbrella crate', umbrellaAdd, toUmbrella(code))].join('\n\n');
}

rmSync(to, { recursive: true, force: true });

function write(path: string, text: string) {
  mkdirSync(dirname(join(to, path)), { recursive: true });
  writeFileSync(join(to, path), text);
}
const page = (title: string, body: string, description?: string) => '---\ntitle: ' + JSON.stringify(title) + '\n' + (description ? 'description: ' + JSON.stringify(description) + '\n' : '') + '---\n\n' + body;

const descriptions: Record<string, string> = {
  'index': 'Install Zenuro, a modular Rust machine learning framework, from crates.io or GitHub and start using tensors, models, and inference.',
  'README.md': 'Explore Zenuro, a modular Rust machine learning framework for tensors, autograd, neural networks, GPU compute, data pipelines, and inference.',
  'architecture.md': 'Explore how Zenuro’s Rust machine learning crates fit together, from numerical foundations and tensors through training, inference, and serving.',
  'benchmarks.md': 'Review Zenuro performance benchmarks for tensor operations, CPU and GPU compute, data loading, inference, and quantization.',
  'environment.md': 'Check Zenuro’s supported platforms, Rust toolchain requirements, and development environment for CPU and GPU workloads.',
  'journal.md': 'Follow Zenuro development milestones, new framework capabilities, performance work, and validation progress.',
  'tech-stack.md': 'See the Rust libraries and tools used by Zenuro for machine learning, GPU compute, data processing, model serving, and documentation.',
  'design/numerics.md': 'Learn how Zenuro defines tensor layout, data types, numerical tolerances, and CPU and GPU computation semantics.',
  'decisions/000-naming.md': 'Read the project decision for the Zenuro umbrella crate and its focused zenuro-* Rust packages.',
  'decisions/001-numerics.md': 'Understand Zenuro’s row-major tensor layout and floating-point tolerance policy for reliable Rust machine learning.',
  'decisions/002-autograd-design.md': 'Learn why Zenuro uses a dynamic reverse-mode computation graph for automatic differentiation in Rust.',
  'decisions/003-data-engine.md': 'Review the design choices behind Zenuro’s lightweight Rust DataFrame and CSV and Parquet data engine.',
  'decisions/004-tokenizer-bpe.md': 'See how Zenuro combines character, byte, and BPE tokenization while keeping BPE support portable in Rust.',
  'decisions/005-gpu-backend.md': 'Learn how Zenuro uses a CPU reference backend and portable wgpu WGSL kernels for GPU compute.',
  'decisions/006-onnx-runtime.md': 'Compare Zenuro’s pure-Rust ONNX inference approach with external Rust and native ONNX runtimes.',
  'zenuro.md': 'Install Zenuro’s umbrella Rust crate for tensors, autograd, neural networks, training, data tools, and inference from one package.',
  'zenuro-autograd.md': 'Add reverse-mode automatic differentiation to Rust tensors with Zenuro autograd, gradient accumulation, no-grad mode, and gradient checking.',
  'zenuro-classic.md': 'Build classical machine learning workflows in Rust with Zenuro fit, prediction, scoring, and cross-validation APIs.',
  'zenuro-cli.md': 'Train, evaluate, predict, register, export, and serve Zenuro models from the Rust command-line interface.',
  'zenuro-core.md': 'Use Zenuro’s shared Rust error types, data types, compute devices, numerical tolerances, and run configuration.',
  'zenuro-data.md': 'Load and prepare CSV, Parquet, and other data formats with Zenuro Rust datasets, data loaders, and ingestion tools.',
  'zenuro-dist.md': 'Run single-node data-parallel training in Rust with worker shards and weighted gradient averaging in Zenuro.',
  'zenuro-gpu.md': 'Use Zenuro CPU and wgpu backends for portable GPU compute and WGSL operations in Rust machine learning workloads.',
  'zenuro-infer.md': 'Run batched model predictions from validated checkpoints and supported ONNX graphs with Zenuro Rust inference.',
  'zenuro-io.md': 'Save and load versioned Zenuro model checkpoints using Safetensors, JSON metadata, and validation checks.',
  'zenuro-loss.md': 'Use differentiable loss functions for Rust machine learning models with Zenuro tensors and automatic differentiation.',
  'zenuro-math.md': 'Use Rust vector and matrix operations for dot products, matrix multiplication, transposes, and linear solves in Zenuro.',
  'zenuro-metrics.md': 'Evaluate Rust machine learning models with Zenuro classification and regression metrics, including accuracy, F1, and RMSE.',
  'zenuro-monitor.md': 'Monitor Rust model services with structured tracing, Prometheus metrics, latency percentiles, and input drift detection.',
  'zenuro-nlp.md': 'Build padded text batches and autoregressive text generation pipelines with Zenuro Rust tokenizers and transformers.',
  'zenuro-nn.md': 'Build Rust neural networks with Zenuro layers, activation functions, initializers, and sequential models.',
  'zenuro-optim.md': 'Train Zenuro models with Rust gradient optimizers, gradient clipping, and learning-rate schedulers.',
  'zenuro-plot.md': 'Create SVG loss curves, metric charts, confusion matrices, ROC curves, and histograms with Zenuro in Rust.',
  'zenuro-preprocess.md': 'Scale, encode, impute, and compose tabular feature pipelines with Zenuro preprocessing tools for Rust tensors.',
  'zenuro-quant.md': 'Quantize Zenuro model weights to int8 and int4, measure quantization error, and run quantized linear layers in Rust.',
  'zenuro-registry.md': 'Version machine learning models with Zenuro’s Rust registry, checkpoint integrity checks, lineage, and lifecycle stages.',
  'zenuro-serve.md': 'Serve Rust model predictions over HTTP with Zenuro batching, authentication, timeouts, health checks, and metrics.',
  'zenuro-stats.md': 'Calculate descriptive statistics, correlations, probability distributions, and hypothesis tests with Zenuro in Rust.',
  'zenuro-tensor.md': 'Use N-dimensional Rust tensors with broadcasting, indexing, reductions, matrix operations, and CPU or GPU device support.',
  'zenuro-tokenizer.md': 'Tokenize text in Rust with Zenuro character, byte, and BPE tokenizers behind a shared API.',
  'zenuro-track.md': 'Track Rust machine learning experiments with Zenuro run configurations, metrics, seeds, and artifacts.',
  'zenuro-train.md': 'Train neural networks in Rust with Zenuro mini-batches, validation, early stopping, and prediction APIs.',
  'zenuro-transformer.md': 'Build Rust transformer models with attention, positional encoding, transformer blocks, language models, and token sampling.',
  'zenuro-vision.md': 'Load images and build differentiable convolution, pooling, and batch normalization layers with Zenuro Rust vision tools.',
};

for (const path of readdirSync(from, { recursive: true }) as string[]) {
  // The CLI is private for now, so its page is not published
  // Not published: the CLI page, and internal design, decision, benchmark and journal notes
  if (!path.endsWith('.md') || /^(zenuro-cli\.md|benchmarks\.md|journal\.md|design\/|decisions\/)/.test(path)) continue;
  let text = readFileSync(join(from, path), 'utf8').replace(/\r\n/g, '\n');
  // Source folder of a crate page, relative to the public repository root
  const sourceDir = text.match(/^\*\*Path:\*\*.*?\(\.\.\/Zenuro\/([^)]+)\)/m)?.[1];
  // Keep maintainer notes (decision records, research, fuzzing, benchmarks, test machines) off the site
  text = text
    .replace(/^\*\*Path:\*\*.*\n/m, '')
    .replace(/^See \[ADR .*\n/gm, '')
    .replace(/Following \[`Research[^)]*\), it separates/, 'It separates')
    .replace(/^## (Fuzz Targets|Running Parity|Benchmarks|Hardware)[\s\S]*?(?=^## |(?![\s\S]))/gm, '');
  const title = path === 'zenuro.md' ? 'zenuro' : text.match(/^# (.+)$/m)?.[1].replace(/[\[\]`]/g, '') ?? basename(path, '.md');
  text = text
    .replace(/\[([^\]]+)\]\([^)]*(?:zenuro-cli\.md|benchmarks\.md|journal\.md|design\/[^)]*|decisions\/[^)]*)\)/g, '$1')
    .replace(/^# .+$/m, '')
    .replace(/\]\((?:\.\.\/)+Zenuro\//g, '](' + blob)
    .replace(/ --manifest-path Zenuro\/Cargo\.toml/g, '')
    .replace(/\]\((?![a-z]+:|#|\.|\/)/g, '](./')
    .replace(/^```(sh|bash|shell)[ \t]*$/gm, '```$1 title="terminal"')
    // File names: a first-line "// path.rs" comment wins, otherwise a sensible default.
    // Fences that already have title="..." or tab="..." are left alone.
    .replace(/^```(rust|rs|toml|wgsl)[ \t]*\n([\s\S]*?)^```[ \t]*$/gm, (_, lang: string, code: string) => {
      const named = code.match(/^(?:\/\/|#) *([\w./-]+\.(?:rs|toml|wgsl))[ \t]*\n/);
      const pkg = basename(path, '.md');
      const isPackage = pkg === 'zenuro' || pkg.startsWith('zenuro-');
      // On package pages, type and function listings ("pub ...", "#[...]") are not examples
      if (!named && isPackage && /^rs|^rust/.test(lang) && /^\s*(pub\b|#\[)/.test(code)) return '```' + lang + '\n' + code + '```';
      const fallback = lang === 'toml' ? (/^\[(package|workspace|dependencies)/m.test(code) ? 'Cargo.toml' : 'config.toml')
        : lang === 'wgsl' ? 'shader.wgsl'
        : isPackage ? pkg + '-example.rs'
        : /fn main\s*\(/.test(code) ? 'main.rs' : 'example.rs';
      return '```' + lang + ' title="' + (named?.[1] ?? fallback) + '"\n' + (named ? code.slice(named[0].length) : code) + '```';
    })
    .replace(/README\.md/g, 'architecture.md');
  // Published crates get install instructions. zenuro-cli is not on crates.io.
  if (/^zenuro(-[a-z]+)?\.md$/.test(path) && path !== 'zenuro-cli.md') {
    const crate = basename(path, '.md');
    // Same order on every package page: overview, install, usage, reference, dependencies
    const [intro, ...sections] = text.replace(/^---[ \t]*$/gm, '').split(/^(?=## )/m);
    const example = exampleSection(crate);
    // A standalone example replaces the longer usage section
    const kept = example ? [example, ...sections.filter((s) => !/^## (Usage|Quick Example)/.test(s))] : sections;
    const rank = (s: string) => /^## (Example|Usage|Quick Example)/.test(s) ? 0 : /^## Dependencies/.test(s) ? 2 : 1;
    const install = '## Installation\n\n```sh title="terminal"\ncargo add ' + crate + '\n```\n\n[View on crates.io](https://crates.io/crates/' + crate + ')'
      + (sourceDir ? ' or [read the source](' + blob + sourceDir + ')' : '');
    text = [intro, install, ...kept.sort((a, b) => rank(a) - rank(b))].map((s) => s.trim()).filter(Boolean).join('\n\n');
  }
  write(path === 'README.md' ? 'architecture.md' : path, page(title, text, descriptions[path]));
}

const indexBody = [
  'Zenuro is a modular, Rust-native machine learning framework for tensors, automatic differentiation, neural networks, data processing, and model inference.',
  '',
  '## Start here',
  '',
  '1. [Install Zenuro](./installation.mdx) in a Cargo project.',
  '2. [Train your first model](./quickstart.md).',
  '3. [Choose the crates](./architecture.md) you need.',
].join('\n');
write('index.md', page('Introduction', indexBody, descriptions['index']));

write('installation.mdx', page('Installation', [
  'You need Rust and Cargo, which you can install with [rustup](https://rustup.rs/). Check the [requirements](./environment.md) for the supported version.',
  '',
  '## Create a project',
  '',
  '```sh title="terminal"',
  'cargo new my-project',
  'cd my-project',
  '```',
  '',
  '## Add Zenuro',
  '',
  '<InstallCommand />',
  '',
  'For a smaller dependency set, add a focused crate such as `zenuro-tensor` instead.',
  '',
  'Next: [Quickstart](./quickstart.md).',
].join('\n')));

write('quickstart.md', page('Quickstart', [
  'Train a small network to learn XOR. Start with the project from [Installation](./installation.mdx) and replace `src/main.rs`:',
  '',
  '```rust title="src/main.rs"',
  'use zenuro::prelude::*;',
  '',
  'fn main() -> Result<()> {',
  '    let x = tensor(&[0.0, 0.0, 0.0, 1.0, 1.0, 0.0, 1.0, 1.0], &[4, 2])?;',
  '    let y = tensor(&[0.0, 1.0, 1.0, 0.0], &[4, 1])?;',
  '',
  '    let mut model = Sequential::new()',
  '        .add(Linear::with_seed(2, 8, 101)?)',
  '        .add(Tanh)',
  '        .add(Linear::with_seed(8, 1, 102)?)',
  '        .add(Sigmoid);',
  '',
  '    let history = Trainer::adam(&mut model, 0.05, Loss::Mse)',
  '        .epochs(400)',
  '        .log_every(100)',
  '        .fit(&x, &y)?;',
  '',
  '    println!("Final loss: {:.6}", history.train_losses.last().unwrap());',
  '    println!("Predictions:\\n{}", predict(&mut model, &x)?);',
  '    Ok(())',
  '}',
  '```',
  '',
  '```sh title="terminal"',
  'cargo run --release',
  '```',
  '',
  'The predictions should move toward 0, 1, 1 and 0.',
  '',
  '## Run an example',
  '',
  'To run the bundled examples, clone the source repository into a separate folder:',
  '',
  '```sh title="terminal"',
  'git clone https://github.com/prasunghimire404/ZenuroPackage.git',
  'cd ZenuroPackage',
  'cargo run -p zenuro --example xor',
  '```',
  '',
  'Replace `xor` with `linear_regression`, `logistic_regression`, `mlp_tabular`, `char_lm` or `small_transformer` to try another one.',
].join('\n')));

// Replaces the maintainer's machine notes from docs/environment.md
write('environment.md', page('Requirements', [
  '| Need | Supported |',
  '| --- | --- |',
  '| Rust | 1.98.1 or newer, 2021 edition |',
  '| Operating system | Linux, Windows, macOS |',
  '| GPU | Optional, through `wgpu` |',
].join('\n'), descriptions['environment.md']));

write('tech-stack.md', page('Tech stack', [
  '| Area | Technology |', '| --- | --- |',
  '| Framework | Rust 2021 Cargo workspace |',
  '| GPU | wgpu with WGSL kernels |',
  '| Serving | axum and tokio |',
  '| Data | csv, Parquet and Arrow |',
  '| Tokenization | Hugging Face tokenizers |', '',
].join('\n'), descriptions['tech-stack.md']));

const groups: [string, string, string[]][] = [
  ['Rocket', 'Get started', ['index', 'installation', 'quickstart', 'environment', 'architecture', 'tech-stack']],
  ['Umbrella', 'Umbrella package', ['zenuro']],
  ['Cpu', 'Core', ['zenuro-core', 'zenuro-math', 'zenuro-tensor', 'zenuro-gpu', 'zenuro-autograd']],
  ['BrainCircuit', 'Models and training', ['zenuro-nn', 'zenuro-loss', 'zenuro-optim', 'zenuro-train', 'zenuro-classic', 'zenuro-vision', 'zenuro-transformer']],
  ['Database', 'Data and language', ['zenuro-data', 'zenuro-preprocess', 'zenuro-stats', 'zenuro-nlp', 'zenuro-tokenizer']],
  ['Server', 'Deployment', ['zenuro-io', 'zenuro-infer', 'zenuro-quant', 'zenuro-registry', 'zenuro-serve', 'zenuro-dist']],
  ['ChartLine', 'Visualization', ['zenuro-metrics', 'zenuro-monitor', 'zenuro-track', 'zenuro-plot']],
  ['PencilRuler', 'Design', ['design', 'decisions']],
  ['FolderKanban', 'Project', ['benchmarks', 'journal']],
];
const exists = (p: string) => ['', '.md', '.mdx'].some((ext) => existsSync(join(to, p + ext)));
const pages = groups.flatMap(([icon, name, items]) => {
  const found = items.filter(exists);
  return found.length ? ['---[' + icon + ']' + name + '---', ...found] : [];
});
// '...' keeps new, ungrouped docs visible
write('meta.json', JSON.stringify({ pages: [...pages, '...'] }));
