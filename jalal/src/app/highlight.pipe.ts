import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({
  name: 'highlight',
  standalone: true
})
export class HighlightPipe implements PipeTransform {
  constructor(private sanitizer: DomSanitizer) {}

  transform(value: any, searchText: string): SafeHtml {
  console.log("Pipe input:", value, "search:", searchText);

  if (!searchText || !value) return value;

  const escaped = searchText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const re = new RegExp(escaped, 'gi');

  const highlighted = value.toString().replace(
    re,
    (match: string) => `<span class="highlight">${match}</span>`
  );

  console.log("Pipe output:", highlighted);
  console.log('HighlightPipe called with:');

  return this.sanitizer.bypassSecurityTrustHtml(highlighted);
}

}
