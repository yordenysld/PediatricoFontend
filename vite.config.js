import path from 'path';
import checker from 'vite-plugin-checker';
import { loadEnv, defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';
// ----------------------------------------------------------------------
var PORT = 8081;
var env = loadEnv('all', process.cwd());
export default defineConfig({
    // base: env.VITE_BASE_PATH,
    plugins: [
        react(),
        checker({
            typescript: true,
            eslint: {
                lintCommand: 'eslint "./src/**/*.{js,jsx,ts,tsx}"',
            },
            overlay: {
                position: 'tl',
                initialIsOpen: false,
            },
        }),
    ],
    resolve: {
        alias: [
            {
                find: /^~(.+)/,
                replacement: path.join(process.cwd(), 'node_modules/$1'),
            },
            {
                find: /^src(.+)/,
                replacement: path.join(process.cwd(), 'src/$1'),
            },
            {
                find: /^@global-state(.+)/,
                replacement: path.join(process.cwd(), './src/Redux/$1'),
            },
            {
                find: /^@assets(.+)/,
                replacement: path.join(process.cwd(), './src/assets/$1'),
            },{
                find: /^@routes(.+)/,
                replacement: path.join(process.cwd(), './src/routes/$1'),
            },{
                find: /^@modules(.+)/,
                replacement: path.join(process.cwd(), './src/modules/$1'),
            },{
                find: /^@type(.+)/,
                replacement: path.join(process.cwd(), './src/types/$1'),
            },{
                find: /^@sections(.+)/,
                replacement: path.join(process.cwd(), './src/sections/$1'),
            },{
                find: /^@layuots(.+)/,
                replacement: path.join(process.cwd(), './src/layuots/$1'),
            },{
                find: /^@lib(.+)/,
                replacement: path.join(process.cwd(), './src/lib/$1'),
            },{
                find: /^@auth1(.+)/,
                replacement: path.join(process.cwd(), './src/auth/$1'),
            },{
                find: /^@utils(.+)/,
                replacement: path.join(process.cwd(), './src/utils/$1'),
            },
        ],
    },
    server: { port: PORT, host: true },
    preview: { port: PORT, host: true },
});
