#!/usr/bin/env node

import {compress, listInputs} from './index.js';

async function main() {
    if (listInputs()) return;
    for (const format of ['gzip', 'brotli', 'zstd']) await compress(format);
}

main()
    .catch(error => {
        console.error(error instanceof Error ? error.message : error);
        process.exitCode = 1;
    });
