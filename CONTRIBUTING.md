# Taking part

- **A problem or an idea**: open an [issue](https://github.com/vijayrev-k/SmArt-v1.0/issues/new/choose). Please leave out private pictures, names and numbers.
- **A security problem**: never in an issue. See [SECURITY.md](SECURITY.md).
- **A change**: fork the project, change it, run the tests and open a pull request to `main`.

## Run and test

```powershell
node server.mjs
npm test
```

SmArt opens on `http://localhost:4870`. [Testing](docs/Testing.md) explains what the tests need.

## Rules of the code

- No framework, no build step and no packages while it runs
- Words on screen go through `S.t()`: plain words, no emoji
- Every edit goes through `S.App.change`, or Undo misses it
- Nothing on screen waits for the internet
- No keys, e-mail addresses, phone numbers or private pictures in code, tests or screenshots
- Parts by other makers need a licence that allows commercial use, and a line in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md)

With a pull request you agree that your change is published under the [MIT licence](LICENSE).
