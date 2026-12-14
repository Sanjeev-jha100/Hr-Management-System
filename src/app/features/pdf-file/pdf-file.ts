import { Component } from '@angular/core';
import { PdfViewerModule } from 'ng2-pdf-viewer';



@Component({
  selector: 'app-pdf-file',
  imports: [PdfViewerModule],
  templateUrl: './pdf-file.html',
  styleUrl: './pdf-file.css',
})
export class PdfFile {
  pdfsrc="https://vadimdez.github.io/ng2-pdf-viewer/assets/pdf-test.pdf"
}
