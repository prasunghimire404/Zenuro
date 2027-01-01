# Zenuro CLI

The Zenuro CLI is the `zenuro` command for training, evaluating, predicting with, and serving models. The source repository includes the CLI, but it is not a crates.io package.

## Install

Clone the source repository and install the command from its root directory:

```sh
git clone https://github.com/prasunghimire404/ZenuroPackage.git
cd ZenuroPackage
cargo install --path apps/zenuro-cli
zenuro --help
```

## Train and evaluate a model

Create the example configuration, train the model, and evaluate its checkpoint:

```sh
cargo run --manifest-path apps/zenuro-cli/Cargo.toml --example config_template > /tmp/zenuro-xor.json
zenuro --help
zenuro train --config /tmp/zenuro-xor.json
zenuro eval --config /tmp/zenuro-xor.json --checkpoint checkpoints/xor-demo
```

The template trains a small XOR model. It saves the model under `checkpoints/xor-demo` and metrics under `runs`.

## Predict

Pass a JSON file containing input rows. Each row must have `input_dim` values from the model configuration:

```sh
printf '[[0, 0], [0, 1], [1, 0], [1, 1]]\n' > /tmp/zenuro-input.json
zenuro predict --checkpoint checkpoints/xor-demo --input /tmp/zenuro-input.json
```

## Other commands

```sh
zenuro register --help
zenuro export --help
zenuro serve --help
```

- `register` adds a checkpoint to a model registry.
- `export` writes supported model weights as an ONNX file.
- `serve` starts an HTTP prediction server.

See the [package list](./README.md) for install commands for all Zenuro crates.
