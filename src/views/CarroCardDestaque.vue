<template>
  <div class="destaque-card-wrapper" @click="$emit('verDetalhe', carro)">
    <div class="destaque-card">
      
      <!-- Badge Destaque -->
      <div class="destaque-badge">
        <i class="fas fa-crown"></i>
        DESTAQUE
      </div>
      
      <!-- Imagem -->
      <div class="destaque-image-container">
        <img 
          :src="carro.imagem_url || 'https://via.placeholder.com/600x400'"
          :alt="carro.modelo"
          class="destaque-image"
        >
      </div>
      
      <!-- Info Overlay -->
      <div class="destaque-info">
        <div class="info-content">
          
          <h3>
            {{ carro.marca }} {{ carro.modelo }}
          </h3>

          <div class="info-preco">
            {{ formatarPreco(carro.preco) }}
          </div>

          <div class="info-specs">
            <span>{{ carro.ano }}</span>

            <!-- ✅ corrigido -->
            <span>
              {{ formatarKm(carro.quilometragem) }}
            </span>

            <!-- opcional -->
            <span v-if="carro.combustivel">
              {{ carro.combustivel }}
            </span>
          </div>

          <button class="btn-detalhes">
            <i class="fas fa-arrow-right"></i>
          </button>

        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  carro: {
    type: Object,
    required: true
  }
})

defineEmits(['verDetalhe'])

const formatarPreco = (preco) => {
  if (!preco) return 'R$ 0,00'
  
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco)
}

const formatarKm = (km) => {
  if (!km) return '0 km'
  return `${km.toLocaleString('pt-BR')} km`
}
</script>

<style scoped>
.destaque-card-wrapper {
  cursor: pointer;
  height: 100%;
  display: flex;
}

.destaque-card {
  position: relative;
  height: 400px;
  width: 100%;
  border-radius: 24px;
  overflow: hidden;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 30px 80px rgba(102,126,234,0.4);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
}

.destaque-card-wrapper:hover .destaque-card {
  transform: translateY(-15px) scale(1.03);
  box-shadow: 0 50px 120px rgba(102,126,234,0.6);
}

.destaque-badge {
  position: absolute;
  top: 25px;
  right: 25px;
  background: rgba(255,215,0,0.95);
  color: #1a1a2e;
  padding: 0.75rem 1.5rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.85rem;
  z-index: 3;
  box-shadow: 0 10px 30px rgba(255,215,0,0.4);
  animation: pulse-gold 2s infinite;
}

@keyframes pulse-gold {
  0%, 100% { box-shadow: 0 10px 30px rgba(255,215,0,0.4); }
  50% { box-shadow: 0 10px 40px rgba(255,215,0,0.6); }
}

.destaque-image-container {
  height: 100%;
  position: relative;
}

.destaque-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: brightness(0.8) contrast(1.1);
  transition: transform 0.6s ease;
}

.destaque-card-wrapper:hover .destaque-image {
  transform: scale(1.1);
}

.destaque-info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0,0,0,0.9));
  padding: 3rem 2rem 2rem;
}

.info-content h3 {
  font-size: 1.8rem;
  font-weight: 800;
  color: white;
  margin-bottom: 0.5rem;
  line-height: 1.3;
}

.info-preco {
  font-size: 2.5rem;
  font-weight: 900;
  color: #ffd700;
  margin-bottom: 1rem;
  text-shadow: 0 2px 10px rgba(0,0,0,0.5);
}

.info-specs {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 2rem;
  color: rgba(255,255,255,0.9);
  font-size: 0.95rem;
}

.info-specs span {
  padding: 0.25rem 0.75rem;
  background: rgba(255,255,255,0.2);
  border-radius: 20px;
  backdrop-filter: blur(10px);
}

.btn-detalhes {
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: rgba(255,255,255,0.95);
  border: none;
  color: #667eea;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  backdrop-filter: blur(20px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.btn-detalhes:hover {
  background: white;
  transform: scale(1.1);
  box-shadow: 0 15px 40px rgba(0,0,0,0.3);
}
</style>