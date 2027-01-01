# `zenuro` (Umbrella Package)

Install the umbrella crate from crates.io:

```sh
cargo add zenuro
```

See the [package list](./README.md) for the other crates and their install commands.

`zenuro` is the main Zenuro package. It gives you common types and tools through one dependency, including tensors, gradients, neural network layers, losses, optimizers, and training helpers.

## Re-exported Modules

- `zenuro::core` (`zenuro-core`)
- `zenuro::math` (`zenuro-math`)
- `zenuro::tensor` (`zenuro-tensor`)
- `zenuro::autograd` (`zenuro-autograd`)
- `zenuro::loss` (`zenuro-loss`)
- `zenuro::optim` (`zenuro-optim`)
- `zenuro::nn` (`zenuro-nn`)
- `zenuro::train` (`zenuro-train`)
- `zenuro::metrics` (`zenuro-metrics`)
- `zenuro::data` (`zenuro-data`)
- `zenuro::preprocess` (`zenuro-preprocess`)
- `zenuro::stats` (`zenuro-stats`)
- `zenuro::classic` (`zenuro-classic`, feature `classic`)
- `zenuro::gpu` (`zenuro-gpu`, feature `gpu`)
- `zenuro::tokenizer` (`zenuro-tokenizer`, feature `transformer`)
- `zenuro::transformer` (`zenuro-transformer`, feature `transformer`)
- `zenuro::io` (`zenuro-io`, feature `io`)
- `zenuro::infer` (`zenuro-infer`, feature `io`)
- `zenuro::track` (`zenuro-track`, feature `prod`)
- `zenuro::registry` (`zenuro-registry`, feature `prod`)
- `zenuro::monitor` (`zenuro-monitor`, feature `prod`)
- `zenuro::serve` (`zenuro-serve`, feature `prod`)
- `zenuro::quant` (`zenuro-quant`, feature `extras`)
- `zenuro::dist` (`zenuro-dist`, feature `extras`)
- `zenuro::vision` (`zenuro-vision`, feature `extras`)
- `zenuro::nlp` (`zenuro-nlp`, feature `extras`)
- `zenuro::plot` (`zenuro-plot`, feature `extras`)
- Cargo feature flags: `default = ["full"]`, `data`, `nn`, `classic`, `transformer`, `gpu`, `io`, `prod`, `extras`, `full`.
- `zenuro::prelude::*` — imports `tensor`, `Tensor`, `Var`, `Module`, `Sequential`, `Linear`, activations, `Loss`, `Trainer`, `predict`, optimizers, schedulers, `DataFrame`, `DataLoader`, scalers/encoders/imputers, classical ML models, `Backend`, `CpuBackend`, `GpuBuffer`, `WgpuBackend`, metrics, and `zenuro_core` types.

---

## Runnable Examples

```bash
cargo run -p zenuro --example xor
cargo run -p zenuro --example linear_regression
cargo run -p zenuro --example logistic_regression
cargo run -p zenuro --example mlp_tabular
cargo run -p zenuro --example char_lm
cargo run -p zenuro --example small_transformer
```

## Quick Example (XOR in ~15 lines)

```rust
use zenuro::prelude::*;

fn main() -> Result<()> {
    let x = tensor(&[0.0, 0.0, 0.0, 1.0, 1.0, 0.0, 1.0, 1.0], &[4, 2])?;
    let y = tensor(&[0.0, 1.0, 1.0, 0.0], &[4, 1])?;

    let mut model = Sequential::new()
        .add(Linear::with_seed(2, 8, 101)?)
        .add(Tanh)
        .add(Linear::with_seed(8, 1, 102)?)
        .add(Sigmoid);

    Trainer::adam(&mut model, 0.05, Loss::Mse).epochs(400).fit(&x, &y)?;
    println!("{}", predict(&mut model, &x)?);
    Ok(())
}
```
