import {readFile, writeFile} from "node:fs/promises";
import * as zlib from "zlib";


async function brotliCompressFile(file, options) {
    const content = await readFile(file);

    let brotliMode;
    if (options.mode === 1) {
        brotliMode = zlib.constants.BROTLI_MODE_TEXT;
    } else if (options.mode === 2) {
        brotliMode = zlib.constants.BROTLI_MODE_FONT;
    } else {
        brotliMode = zlib.constants.BROTLI_MODE_GENERIC;
    }
    options = {
        params: {
            [zlib.constants.BROTLI_PARAM_MODE]: brotliMode,
            [zlib.constants.BROTLI_PARAM_QUALITY]: options.quality,
            [zlib.constants.BROTLI_PARAM_SIZE_HINT]: content.length,
            [zlib.constants.BROTLI_PARAM_LGWIN]: options.lgwin
        }
    };

    const compressedContent = zlib.brotliCompressSync(content, options);
    if (compressedContent !== null && compressedContent.length < content.length) {
        await writeFile(file + '.br', compressedContent);
        return compressedContent.length;
    }
    return content.length;
}

process.on('message', async (message) => {
    const fileSize = await brotliCompressFile(message.name, message.options);
    process.send(fileSize);
});

process.send({ready: true});
