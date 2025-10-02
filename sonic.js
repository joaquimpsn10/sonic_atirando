var SONIC_DIREITA = 1;
var SONIC_ESQUERDA = 2;

function Sonic(context, teclado, imagem, animacao) {
   this.context = context;
   this.teclado = teclado;
   this.animacao = animacao;
   this.x = 0;
   this.y = 0;
   this.velocidade = 10;

   this.sheet = new Spritesheet(context, imagem, 3, 8);
   this.sheet.intervalo = 60;

   this.andando = false;
   this.direcao = SONIC_DIREITA;
}

Sonic.prototype = {
   atualizar: function() {
      if (this.teclado.pressionada(SETA_DIREITA)) {
         if (!this.andando || this.direcao != SONIC_DIREITA) {
            this.sheet.linha = 1;
            this.sheet.coluna = 0;
         }
         this.andando = true;
         this.direcao = SONIC_DIREITA;
         this.sheet.proximoQuadro();
         this.x += this.velocidade;
      } else if (this.teclado.pressionada(SETA_ESQUERDA)) {
         if (!this.andando || this.direcao != SONIC_ESQUERDA) {
            this.sheet.linha = 2;
            this.sheet.coluna = 0;
         }
         this.andando = true;
         this.direcao = SONIC_ESQUERDA;
         this.sheet.proximoQuadro();
         this.x -= this.velocidade;
      } else {
         this.sheet.linha = 0;
         this.sheet.coluna = (this.direcao == SONIC_DIREITA) ? 0 : 1;
         this.andando = false;
      }
   },

   desenhar: function() {
      this.sheet.desenhar(this.x, this.y);
   },

   atirar: function() {
      var tiro = new Bola(this.context);
      tiro.x = this.x + (this.direcao == SONIC_DIREITA ? 50 : -10);
      tiro.y = this.y + 25;
      tiro.raio = 4;
      tiro.cor = 'red';
      tiro.velocidadeX = this.direcao == SONIC_ESQUERDA ? -15 : 15;
      this.animacao.novoSprite(tiro);
   }
};