# Project Checks

To check the project run this command:

```bash
npm run check
```

</br></br>

This is a script defined in `packages.json`.

It will perform several checks, and stop as soon as one finds an error.

This script runs the checks below.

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

Type checking.

```bash
npx tsc --noEmit
```

</br></br>

Run the linter

```bash
npm run lint
```

</br></br>

Check formatting

```bash
npx prettier .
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
