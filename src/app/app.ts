import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('jogodavelha-angular');
  protected tabuleiro: string[] = Array(9).fill('');
  protected jogadorAtual = signal('X');
  protected vencedor = signal<string | null>(null);
  protected fimDeJogo = signal(false);

  constructor() {
    this.iniciarJogo();
  }

  iniciarJogo() {
    this.tabuleiro = Array(9).fill('');
    this.jogadorAtual.set('X');
    this.vencedor.set(null);
    this.fimDeJogo.set(false);
  }

  aoClicarCelula(indice: number) {
    if (this.tabuleiro[indice] === '' && !this.vencedor()) {
      this.tabuleiro[indice] = this.jogadorAtual();
      if (this.verificarVencedor()) {
        this.vencedor.set(this.jogadorAtual());
        this.fimDeJogo.set(true);
      } else {
        this.jogadorAtual.set(this.jogadorAtual() === 'X' ? 'O' : 'X');
        if (!this.temNulo()) {
          this.fimDeJogo.set(true);
        }
      }
    }
  }

  // Verifica se ainda há células vazias no tabuleiro
  temNulo(): boolean {
    return this.tabuleiro.includes('');
  }

  private verificarVencedor(): boolean {
    const b = this.tabuleiro;
    const linhas = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6]
    ];

    for (const linha of linhas) {
      const [a, bIndex, c] = linha;
      if (b[a] && b[a] === b[bIndex] && b[a] === b[c]) {
        return true;
      }
    }
    return false;
  }
}
