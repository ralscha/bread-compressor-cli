import {readFile, writeFile} from "node:fs/promises";
import { init, compress } from "@bokuweb/zstd-wasm";


async function zstdCompressFile(file, options) {
    await init();
    const content = await readFile(file);

    const compressedContent = compress(content, options.level);
    if (compressedContent !== null && compressedContent.length < content.length) {
        await writeFile(file + '.zst', compressedContent);
        return compressedContent.length;
    }
    return content.length;
}

process.on('message', async (message) => {
    const fileSize = await zstdCompressFile(message.name, message.options);
    process.send(fileSize);
});

process.send({ready: true});
