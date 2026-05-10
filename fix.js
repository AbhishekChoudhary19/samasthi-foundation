const fs = require('fs');
let ts = fs.readFileSync('src/app/pages/gallery/gallery.ts', 'utf8');

// I will just read my extract-gallery.js result from the original file again
const originalHtml = fs.readFileSync('gallery.html', 'utf8');
let combinedScript = '';
const scripts = [...originalHtml.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)];
scripts.forEach(m => { combinedScript += m[1] + '\n'; });

let js = combinedScript.trim();
js = js.replace(/feather\.replace\(\);[\s\S]*$/, '');

// Add ! correctly using node regex
js = js.replace(/document\.getElementById\((.*?)\)/g, 'document.getElementById($1)!');
js = js.replace(/document\.querySelector\((.*?)\)/g, 'document.querySelector($1)!');
js = js.replace(/document\.querySelectorAll\((.*?)\)/g, 'document.querySelectorAll($1)!');
js = js.replace(/document\.getElementById\((.*?)\)!\.addEventListener/g, 'document.getElementById($1)!.addEventListener');

let updatedTs = "import { Component, AfterViewInit } from '@angular/core';\n" +
"@Component({\n" +
"  selector: 'app-gallery',\n" +
"  imports: [],\n" +
"  templateUrl: './gallery.html',\n" +
"  styleUrl: './gallery.css',\n" +
"})\n" +
"export class Gallery implements AfterViewInit {\n" +
"  ngAfterViewInit() {\n" +
"    setTimeout(() => { this.initGallery(); }, 100); \n" +
"  }\n\n" +
"  initGallery() {\n" + js + "\n  }\n}";

fs.writeFileSync('src/app/pages/gallery/gallery.ts', updatedTs);
console.log('Fixed gallery.ts');
