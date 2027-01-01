# Zenuro packages

Zenuro is a set of Rust crates for building and running machine learning models. Add `zenuro` to get the common APIs, or add a smaller crate when you only need one part.

## Install

Install Rust and Cargo, create a project, then add the umbrella crate:

```sh
cargo new my-project
cd my-project
cargo add zenuro
```

For a smaller dependency set, choose a crate from the list below and run its `cargo add` command.

## Packages

| Crate | What it does | Install | Guide |
| --- | --- | --- | --- |
| [`zenuro`](https://crates.io/crates/zenuro) | Common APIs and prelude for Zenuro. | `cargo add zenuro` | [Guide](./zenuro.md) |
| [`zenuro-core`](https://crates.io/crates/zenuro-core) | Shared errors, data types, devices, and configuration. | `cargo add zenuro-core` | [Guide](./zenuro-core.md) |
| [`zenuro-math`](https://crates.io/crates/zenuro-math) | Vector and matrix operations. | `cargo add zenuro-math` | [Guide](./zenuro-math.md) |
| [`zenuro-tensor`](https://crates.io/crates/zenuro-tensor) | N-dimensional tensors and tensor operations. | `cargo add zenuro-tensor` | [Guide](./zenuro-tensor.md) |
| [`zenuro-gpu`](https://crates.io/crates/zenuro-gpu) | CPU and GPU compute backends. | `cargo add zenuro-gpu` | [Guide](./zenuro-gpu.md) |
| [`zenuro-autograd`](https://crates.io/crates/zenuro-autograd) | Automatic differentiation and gradients. | `cargo add zenuro-autograd` | [Guide](./zenuro-autograd.md) |
| [`zenuro-nn`](https://crates.io/crates/zenuro-nn) | Neural network layers and models. | `cargo add zenuro-nn` | [Guide](./zenuro-nn.md) |
| [`zenuro-loss`](https://crates.io/crates/zenuro-loss) | Regression and classification loss functions. | `cargo add zenuro-loss` | [Guide](./zenuro-loss.md) |
| [`zenuro-optim`](https://crates.io/crates/zenuro-optim) | SGD, Adam, gradient clipping, and learning-rate schedules. | `cargo add zenuro-optim` | [Guide](./zenuro-optim.md) |
| [`zenuro-train`](https://crates.io/crates/zenuro-train) | Model training, validation, and prediction. | `cargo add zenuro-train` | [Guide](./zenuro-train.md) |
| [`zenuro-classic`](https://crates.io/crates/zenuro-classic) | Regression, KNN, trees, forests, and clustering. | `cargo add zenuro-classic` | [Guide](./zenuro-classic.md) |
| [`zenuro-transformer`](https://crates.io/crates/zenuro-transformer) | Transformer blocks and language models. | `cargo add zenuro-transformer` | [Guide](./zenuro-transformer.md) |
| [`zenuro-vision`](https://crates.io/crates/zenuro-vision) | Image loading and vision layers. | `cargo add zenuro-vision` | [Guide](./zenuro-vision.md) |
| [`zenuro-data`](https://crates.io/crates/zenuro-data) | Data readers, dataframes, datasets, and loaders. | `cargo add zenuro-data` | [Guide](./zenuro-data.md) |
| [`zenuro-preprocess`](https://crates.io/crates/zenuro-preprocess) | Data scaling, encoding, and missing-value handling. | `cargo add zenuro-preprocess` | [Guide](./zenuro-preprocess.md) |
| [`zenuro-stats`](https://crates.io/crates/zenuro-stats) | Descriptive statistics, distributions, and tests. | `cargo add zenuro-stats` | [Guide](./zenuro-stats.md) |
| [`zenuro-tokenizer`](https://crates.io/crates/zenuro-tokenizer) | Character, byte, and BPE tokenizers. | `cargo add zenuro-tokenizer` | [Guide](./zenuro-tokenizer.md) |
| [`zenuro-nlp`](https://crates.io/crates/zenuro-nlp) | Text batches and language-model generation. | `cargo add zenuro-nlp` | [Guide](./zenuro-nlp.md) |
| [`zenuro-io`](https://crates.io/crates/zenuro-io) | Model checkpoints and bundles. | `cargo add zenuro-io` | [Guide](./zenuro-io.md) |
| [`zenuro-infer`](https://crates.io/crates/zenuro-infer) | Model prediction and supported ONNX inference. | `cargo add zenuro-infer` | [Guide](./zenuro-infer.md) |
| [`zenuro-quant`](https://crates.io/crates/zenuro-quant) | Int8 and int4 model quantization. | `cargo add zenuro-quant` | [Guide](./zenuro-quant.md) |
| [`zenuro-dist`](https://crates.io/crates/zenuro-dist) | Multi-worker training. | `cargo add zenuro-dist` | [Guide](./zenuro-dist.md) |
| [`zenuro-track`](https://crates.io/crates/zenuro-track) | Experiment settings, metrics, and artifacts. | `cargo add zenuro-track` | [Guide](./zenuro-track.md) |
| [`zenuro-registry`](https://crates.io/crates/zenuro-registry) | Versioned model records and promotion stages. | `cargo add zenuro-registry` | [Guide](./zenuro-registry.md) |
| [`zenuro-monitor`](https://crates.io/crates/zenuro-monitor) | Request metrics and feature-drift checks. | `cargo add zenuro-monitor` | [Guide](./zenuro-monitor.md) |
| [`zenuro-serve`](https://crates.io/crates/zenuro-serve) | HTTP server for model predictions. | `cargo add zenuro-serve` | [Guide](./zenuro-serve.md) |
| [`zenuro-metrics`](https://crates.io/crates/zenuro-metrics) | Classification and regression metrics. | `cargo add zenuro-metrics` | [Guide](./zenuro-metrics.md) |
| [`zenuro-plot`](https://crates.io/crates/zenuro-plot) | SVG charts for losses and model metrics. | `cargo add zenuro-plot` | [Guide](./zenuro-plot.md) |

## Install the CLI

The `zenuro` command-line app is in the source repository. It is not a crates.io package. Clone the repository and install the CLI from its workspace root:

```sh
git clone https://github.com/prasunghimire404/ZenuroPackage.git
cd ZenuroPackage
cargo install --path apps/zenuro-cli
zenuro --help
```

See the [CLI guide](./zenuro-cli.md) for command examples.

## Run an example

From the cloned source repository, run:

```sh
cargo run -p zenuro --example xor
```
