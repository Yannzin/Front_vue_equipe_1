<template>
  <div class="carro-card-wrapper" @click="irParaDetalhe">
    <div class="carro-card">
      <!-- Badge Categoria -->
      <div 
        v-if="carro.categoria"
        class="categoria-badge"
        :class="categoriaClass"
      >
        {{ carro.categoria }}
      </div>

      <!-- Imagem Expandida (60% da altura) -->
      <div class="card-image-container">
        <img 
          :src="carro.imagem_url || 'https://via.placeholder.com/400x280?text=CARRO'" 
          :alt="carro.modelo"
          class="card-image"
          loading="lazy"
        >
        
        <!-- Overlay Premium -->
        <div class="card-overlay">
          <div class="overlay-content">
            <i class="fas fa-eye icon"></i>
            <span class="text">Ver Detalhes</span>
            <div class="arrow">
              <i class="fas fa-arrow-right"></i>
            </div>
          </div>
        </div>

        <!-- Badge Destaque (opcional) -->
        <div v-if="carro.destaque" class="destaque-badge">
          <i class="fas fa-crown"></i>
          Destaque
        </div>
      </div>
      
      <!-- Conteúdo Otimizado (40% da altura) -->
      <div class="card-content">
        <!-- Header: Marca + Ano -->
        <div class="card-header">
          <h3 class="marca-modelo">
            {{ carro.marca }} {{ carro.modelo }}
          </h3>
          <div class="ano-badge">
            {{ carro.ano }}
          </div>
        </div>

        <!-- Specs Compactos -->
        <div class="card-specs">
          <span class="spec">
            <i class="fas fa-tachometer-alt"></i>
            {{ formatarKm(carro.quilometragem || carro.km) }}
          </span>
          <span class="spec">{{ carro.combustivel || 'Gasolina' }}</span>
          <span class="spec">{{ carro.transmissao || 'Auto' }}</span>
        </div>

        <!-- Preço Destacado + Botão -->
        <div class="card-footer">
          <div class="preco-container">
            <div class="preco-principal">
              {{ formatarPreco(carro.preco) }}
            </div>
            <div class="preco-label">à vista</div>
          </div>
          
          <button class="btn-detalhes">
            <span>Ver Oferta</span>
            <i class="fas fa-arrow-right ms-2"></i>
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { computed } from 'vue'

const props = defineProps({
  carro: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['verDetalhe'])

const router = useRouter()

const irParaDetalhe = () => {
  emit('verDetalhe', props.carro)
  // ou router.push(`/carro/${props.carro.id}`)
}

// Cores por categoria
const categoriaClass = computed(() => {
  const cores = {
    'SUV': 'bg-gradient-to-r from-orange-400 to-yellow-500 shadow-orange-300',
    'Sedan': 'bg-gradient-to-r from-blue-400 to-blue-600 shadow-blue-300',
    'Coupé': 'bg-gradient-to-r from-red-400 to-pink-500 shadow-red-300',
    'Hatch': 'bg-gradient-to-r from-green-400 to-emerald-500 shadow-green-300',
    'Picape': 'bg-gradient-to-r from-indigo-500 to-purple-600 shadow-indigo-300',
    'default': 'bg-gradient-to-r from-gray-400 to-gray-500 shadow-gray-300'
  }
  return cores[props.carro?.categoria] || cores.default
})

const formatarPreco = (preco) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 0
  }).format(preco || 0)
}

const formatarKm = (km) => {
  const num = km || 0
  if (num >= 1000000) return `${(num/1000000).toFixed(1)}M km`
  if (num >= 1000) return `${(num/1000).toFixed(0)}K km`
  return `${num.toLocaleString('pt-BR')} km`
}
</script>

<style scoped>
.carro-card-wrapper {
  height: 100%;
  display: flex;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  padding: 4px;
}

.carro-card {
  height: 100%;
  width: 100%;
  display: flex;
  flex-direction: column;
  background: linear-gradient(145deg, #ffffff 0%, #f8fafc 100%);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
  border: 1px solid rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(16px);
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
}

/* HOVER PERFEITO */
.carro-card-wrapper:hover .carro-card {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 
    0 25px 60px rgba(0, 0, 0, 0.15),
    0 0 0 1px rgba(255, 255, 255, 0.9);
}

/* BADGE CATEGORIA */
.categoria-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  z-index: 10;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
}

/* IMAGEM 60% DA ALTURA */
.card-image-container {
  height: 240px; /* 🔥 ALTURA FIXA */
  min-height: 240px;
  position: relative;
  overflow: hidden;
}

.card-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.carro-card-wrapper:hover .card-image {
  transform: scale(1.08);
}

/* OVERLAY MODERNO */
.card-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg, 
    rgba(15, 15, 35, 0.85) 0%, 
    rgba(26, 26, 46, 0.75) 100%
  );
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.carro-card-wrapper:hover .card-overlay {
  opacity: 1;
}

.overlay-content {
  text-align: center;
  color: white;
  transform: translateY(20px);
  transition: transform 0.4s ease;
}

.carro-card-wrapper:hover .overlay-content {
  transform: translateY(0);
}

.icon {
  font-size: 1.5rem;
  margin-bottom: 8px;
  display: block;
}

.text {
  font-size: 0.95rem;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.arrow {
  margin-top: 8px;
  font-size: 0.8rem;
  opacity: 0.8;
}

/* BADGE DESTAQUE */
.destaque-badge {
  position: absolute;
  top: 16px;
  right: 16px;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  color: #1f2937;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  box-shadow: 0 4px 20px rgba(251, 191, 36, 0.4);
  animation: pulse-destaque 2s infinite;
}

@keyframes pulse-destaque {
  0%, 100% { 
    box-shadow: 0 4px 20px rgba(251, 191, 36, 0.4); 
  }
  50% { 
    box-shadow: 0 4px 28px rgba(251, 191, 36, 0.6); 
  }
}

/* CONTEÚDO 40% DA ALTURA */
.card-content {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

/* HEADER: MARCA + MODELO + ANO */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
}

.marca-modelo {
  font-size: 1.1rem;
  font-weight: 800;
  color: #1f2937;
  line-height: 1.3;
  min-height: 2.8em;
  margin: 0;
  flex: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.ano-badge {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 6px 12px;
  border-radius: 16px;
  font-size: 0.8rem;
  font-weight: 700;
  white-space: nowrap;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

/* SPECS COMPACTOS */
.card-specs {
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
}

.spec {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 0.85rem;
  color: #64748b;
  font-weight: 600;
}

.spec i {
  font-size: 0.8rem;
  color: #667eea;
  width: 16px;
}

/* FOOTER: PREÇO + BOTÃO */
.card-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding-top: 12px;
  border-top: 1px solid rgba(0, 0, 0, 0.05);
}

.preco-container {
  flex: 1;
}

.preco-principal {
  font-size: 1.6rem;
  font-weight: 900;
  background: linear-gradient(135deg, #1f2937 0%, #374151 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.2;
  margin-bottom: 2px;
}

.preco-label {
  font-size: 0.75rem;
  color: #9ca3af;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.btn-detalhes {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 700;
  display: flex;
  align-items: center;
  gap: 6px;
  transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  white-space: nowrap;
  box-shadow: 0 4px 16px rgba(102, 126, 234, 0.3);
}

.btn-detalhes:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
}

/* RESPONSIVO PERFEITO */
@media (max-width: 768px) {
  .carro-card {
    border-radius: 20px;
  }
  
  .card-image-container {
    min-height: 180px;
  }
  
  .card-specs {
    flex-direction: column;
    gap: 8px;
  }
  
  .card-footer {
    flex-direction: column;
    gap: 12px;
    align-items: stretch;
    min-height: 70px;
  }
  
  .btn-detalhes {
    justify-content: center;
  }
}

@media (max-width: 480px) {
  .marca-modelo {
    font-size: 1rem;
  }
  
  .preco-principal {
    font-size: 1.4rem;
  }
}
</style>