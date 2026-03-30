import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-detalhe-produto',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './detalhe-produto.html',
})
export class DetalheProduto {
  @Input() produto: any;
  @Output() fechar = new EventEmitter<void>();
}
