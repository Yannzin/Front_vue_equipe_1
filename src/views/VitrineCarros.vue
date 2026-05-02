<template>
  <div class="vitrine-container">

    <!-- HERO -->
    <section class="hero-section">
      <div class="hero-overlay">
        <div class="hero-content">
          <h1 class="hero-title">Drive Imports</h1>
          <p class="hero-subtitle">
            Os melhores veículos importados do mercado.
          </p>

          <div class="hero-buttons">
            <a href="#carros" class="btn btn-primary btn-lg hero-btn">
              Ver Veículos
            </a>

            <a 
              href="https://wa.me/5511999999999"
              class="btn btn-outline-light btn-lg hero-btn"
              target="_blank"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- BUSCA -->
    <section class="search-section">
      <div class="container">
        <div class="search-input-group">
          <input 
            type="text"
            class="form-control search-input"
            placeholder="Buscar por marca, modelo ou ano..."
            v-model="searchQuery"
          >
          <button 
            class="btn btn-primary search-btn"
            @click="scrollCarros"
          >
            🔍
          </button>
        </div>
      </div>
    </section>

    <!-- CARROS -->
    <section id="carros" class="carros-section">
      <div class="container">

        <!-- HEADER -->
        <div class="section-header">
          <h2 class="section-title">Nossos Veículos</h2>
        </div>

        <!-- LOADING -->
        <div v-if="loading" class="row g-4">
          <div 
            v-for="n in 6" 
            :key="n" 
            class="col-lg-4 col-md-6 col-12"
          >
            <div class="skeleton-card"></div>
          </div>
        </div>

        <!-- CONTEÚDO -->
        <div v-else>

          <!-- DESTAQUES -->
          <div v-if="carrosDestaque.length" class="mb-5">

            <div class="destaque-header mb-4">
              <h3 class="destaque-title">
                ⭐ Veículos em Destaque
              </h3>
            </div>

            <div class="row g-4">
              <div 
                v-for="carro in carrosDestaque"
                :key="carro.id"
                class="col-lg-4 col-md-6 col-12"
              >
                <CarroCardDestaque
                  :carro="carro"
                  @verDetalhe="irParaDetalhe"
                />
              </div>
            </div>
          </div>

          <!-- LISTA NORMAL (SEM DUPLICAR DESTAQUE) -->
          <div class="carros-grid">
            <div 
              v-for="carro in carrosFiltradosSemDestaque"
              :key="carro.id"
              class="col-xl-3 col-lg-4 col-md-6 col-12"
            >
              <CarroCard
                :carro="carro"
                @verDetalhe="irParaDetalhe"
              />
            </div>
          </div>

          <!-- SEM RESULTADO -->
          <div 
            v-if="carrosFiltradosSemDestaque.length === 0 && !carrosDestaque.length"
            class="text-center mt-5"
          >
            <p>Nenhum veículo encontrado</p>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>




<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { useRouter } from 'vue-router'

import CarroCard from '@/views/CarroCard.vue'
import CarroCardDestaque from '@/views/CarroCardDestaque.vue'

const carrosFiltradosSemDestaque = computed(() => {
  const destaqueIds = carrosDestaque.value.map(c => c.id)

  return carrosFiltrados.value.filter(
    carro => !destaqueIds.includes(carro.id)
  )
})

const router = useRouter()

const carros = ref([])
const searchQuery = ref('')
const loading = ref(true)

// 🔥 DESTAQUES (top 3)
const carrosDestaque = computed(() => {
  return carros.value.slice(0, 3)
})

// 🔥 LISTA NORMAL (SEM duplicar destaque)
const carrosFiltrados = computed(() => {
  let lista = carros.value.slice(3)

  if (searchQuery.value) {
    lista = lista.filter(c =>
      `${c.marca} ${c.modelo} ${c.ano}`
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase())
    )
  }

  return lista
})

// 🔥 API
const carregarCarros = async () => {
  try {
    const res = await axios.get('http://localhost:5000/api/public/carros')
    carros.value = res.data || []
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}

// 🔥 NAV
const irParaDetalhe = (carro) => {
  router.push(`/carro/${carro.id}`)
}

// 🔥 SCROLL
const scrollCarros = () => {
  document.querySelector('#carros')?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(carregarCarros)
</script>

<style scoped>
.vitrine-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.hero-section {
  height: 100vh;
  background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
              url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80') center/cover;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}

.hero-overlay {
  background: rgba(0,0,0,0.4);
  backdrop-filter: blur(10px);
  padding: 3rem;
  border-radius: 20px;
  text-align: center;
  max-width: 800px;
  margin: 0 2rem;
}

.hero-title {
  font-size: clamp(3rem, 8vw, 6rem);
  font-weight: 800;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin-bottom: 1.5rem;
  letter-spacing: -0.02em;
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
  margin-bottom: 3rem;
  line-height: 1.6;
}

.hero-buttons {
  gap: 1.5rem;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
}

.hero-btn {
  padding: 1rem 2.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  backdrop-filter: blur(10px);
}

.hero-btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 40px rgba(0,0,0,0.3);
}

.search-section {
  padding: 4rem 0;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
}

.search-container {
  max-width: 800px;
  margin: 0 auto;
}

.search-input-group {
  display: flex;
  background: rgba(255,255,255,0.95);
  border-radius: 50px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
  border: 1px solid rgba(255,255,255,0.2);
}

.search-input {
  flex: 1;
  border: none;
  padding: 1.5rem 2rem;
  font-size: 1.1rem;
  background: transparent;
}

.search-input::placeholder {
  color: #666;
}

.search-btn {
  padding: 1.5rem 2.5rem;
  border-radius: 0 50px 50px 0;
  font-weight: 600;
  border: none;
}

.carros-section {
  padding: 6rem 0;
}

.section-header {
  text-align: center;
  margin-bottom: 4rem;
}

.section-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  background: linear-gradient(135deg, #fff 0%, #e0e7ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
}

.section-subtitle {
  font-size: 1.3rem;
  opacity: 0.8;
  max-width: 600px;
  margin: 0 auto;
}

.cta-section {
  padding: 6rem 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.cta-content {
  text-align: center;
  max-width: 800px;
  margin: 0 auto;
}

.cta-content h2 {
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 800;
  margin-bottom: 1.5rem;
}

.cta-content p {
  font-size: 1.3rem;
  opacity: 0.9;
  margin-bottom: 3rem;
}

.btn-whatsapp {
  background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
  color: white !important;
  padding: 1.2rem 3rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 1.2rem;
  transition: all 0.3s ease;
  box-shadow: 0 15px 35px rgba(37,211,102,0.4);
}

.btn-whatsapp:hover {
  transform: translateY(-3px);
  box-shadow: 0 25px 50px rgba(37,211,102,0.6);
}

/* Skeleton Loading */
.skeleton-card {
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
}

.skeleton-image,
.skeleton-text,
.skeleton-price {
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: loading 1.5s infinite;
  border-radius: 8px;
}

.skeleton-image {
  height: 250px;
}

.skeleton-text {
  height: 20px;
  width: 80%;
  margin-bottom: 0.5rem;
}

.skeleton-text.small {
  width: 60%;
  height: 18px;
}

.skeleton-price {
  height: 30px;
  width: 70%;
}

@keyframes loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

/* Destaque Header */
.destaque-header {
  margin-bottom: 2rem;
}

.destaque-title {
  font-size: 2rem;
  font-weight: 700;
  color: #fff;
}

/* Responsive */
@media (max-width: 768px) {
  .hero-buttons {
    flex-direction: column;
    align-items: center;
  }
  
  .hero-btn {
    width: 100%;
    max-width: 300px;
  }
  
  .search-input-group {
    flex-direction: column;
    border-radius: 20px;
  }
  
  .search-btn {
    border-radius: 0 0 20px 20px;
    margin-top: 1px;
  }
}


.carros-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

.destaque-grid {
  grid-template-columns: repeat(3, 1fr);
}

.carros-grid > * {
  width: 100%;
}

@media (max-width: 1200px) {
  .carros-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}





</style>