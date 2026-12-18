# Project Checks

To check the project run this command:

```bash
npm run check
```

</br></br>

This is a script defined in `package.json`.

It will perform several checks, and stop as soon as one finds an error.

This script runs each check below, except `npm outdated`, which only reports newer versions and is run by hand.

## Manual Checks

Check for build errors.

```bash
npm run build
```

</br></br>

Check for vulnerabilities

```bash
npm audit
```

</br></br>

Type checking. The `-b` (build) flag is needed: the root `tsconfig.json` only references the app and node configs, and plain `tsc` doesn't follow references, so it would check no files.

```bash
npx tsc -b
```

</br></br>

Run the linter

```bash
npm run lint
```

</br></br>

Check formatting

```bash
npx prettier --check .
```

</br></br>

Check for outdated packages

```bash
npm outdated
```

</br></br>

Check for hanging files and exports

```bash
npx knip
```

</br></br>
