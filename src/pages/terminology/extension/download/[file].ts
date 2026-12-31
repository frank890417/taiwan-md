import type { APIRoute, GetStaticPaths } from 'astro';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { recordDep } from '../../../../utils/build-deps';

const packages = new Map([
  ['chromium.zip', ['chromium.zip', 'application/zip']],
  ['edge.zip', ['edge.zip', 'application/zip']],
  ['firefox.zip', ['firefox.zip', 'application/zip']],
  ['phrases.tsv', ['phrases.tsv', 'text/tab-separated-values; charset=utf-8']],
  ['text-substitutions.plist', ['Text Substitutions.plist', 'application/xml']],
]);

export const getStaticPaths = (() => {
  return Array.from(packages, ([file, [name, contentType]]) => ({
    params: { file },
    props: { name, contentType },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ name: string; contentType: string }> = async ({
  params,
  props,
}) => {
  const { name, contentType } = props;
  const path = `apps/terminology-extension/packages/${name}`;
  recordDep(path);
  const data = await readFile(resolve(path));
  return new Response(new Uint8Array(data), {
    headers: {
      'Content-Type': contentType,
      'Content-Disposition': `attachment; filename="${params.file}"`,
    },
  });
};
