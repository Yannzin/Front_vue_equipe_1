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

      <!-- TÍTULO CENTRALIZADO IGUAL FOTO2 -->
      <div class="container">
        <div class="section-header">
          <h2 class="section-title">Nossos Veículos</h2>
        </div>
      </div>

      <!-- CARDS OCUPANDO A TELA IGUAL FOTO1 -->
      <div class="cards-full-container">

        <!-- LOADING -->
        <div v-if="loading" class="carros-grid">
          <div v-for="n in 9" :key="n">
            <div class="skeleton-card"></div>
          </div>
        </div>

        <!-- CONTEÚDO -->
        <div v-else>

          <!-- DESTAQUES -->
          <div v-if="carrosDestaque.length" class="destaques-area">
            <div class="destaque-header">
              <h3 class="destaque-title">
                ⭐ Veículos em Destaque
              </h3>
            </div>

            <div class="destaque-grid">
              <div 
                v-for="carro in carrosDestaque"
                :key="carro.id"
              >
                <CarroCardDestaque
                  :carro="carro"
                  @verDetalhe="irParaDetalhe"
                />
              </div>
            </div>
          </div>

          <!-- LISTA NORMAL -->
          <div class="carros-grid">
            <div 
              v-for="carro in carrosFiltradosSemDestaque"
              :key="carro.id"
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

const router = useRouter()

const carros = ref([])
const searchQuery = ref('')
const loading = ref(true)

const carrosDestaque = computed(() => {
  return carros.value.slice(0, 3)
})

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

const carrosFiltradosSemDestaque = computed(() => {
  const destaqueIds = carrosDestaque.value.map(c => c.id)
  return carrosFiltrados.value.filter(carro => !destaqueIds.includes(carro.id))
})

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

const irParaDetalhe = (carro) => {
  router.push(`/carro/${carro.id}`)
}

const scrollCarros = () => {
  document.querySelector('#carros')?.scrollIntoView({ behavior: 'smooth' })
}

onMounted(carregarCarros)




const linksCompra = {
  1: 'https://site.com/compra/mustang',
  2: 'https://site.com/compra/huracan',
  3: 'https://site.com/compra/bmw-m4',
}

const abrirLinkCompra = (carro) => {
  const link = linksCompra[carro.id]

  if (link) {
    window.open(link, '_blank')
  } else {
    alert('Link de compra não cadastrado para este carro.')
  }
}


</script>

<style scoped>
.vitrine-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

/* HERO */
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
}

.hero-subtitle {
  font-size: 1.5rem;
  opacity: 0.9;
  margin-bottom: 3rem;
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
  transition: all 0.3s ease;
}

.hero-btn:hover {
  transform: translateY(-3px);
}

/* BUSCA */
.search-section {
  padding: 4rem 0;
  background: rgba(255,255,255,0.05);
  backdrop-filter: blur(20px);
}

.search-input-group {
  display: flex;
  background: rgba(255,255,255,0.95);
  border-radius: 50px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0,0,0,0.2);
}

.search-input {
  flex: 1;
  border: none;
  padding: 1.5rem 2rem;
  font-size: 1.1rem;
  background: transparent;
}

.search-btn {
  padding: 1.5rem 2.5rem;
  border-radius: 0 50px 50px 0;
  border: none;
}

/* SEÇÃO CARROS */
.carros-section {
  padding: 4rem 0 6rem;
}

.section-header {
  text-align: center;
  margin-bottom: 3rem;
}

.section-title {
  font-size: clamp(2.5rem, 5vw, 4rem);
  font-weight: 800;
  background: linear-gradient(135deg, #fff 0%, #e0e7ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* CONTAINER FULL SÓ DOS CARDS */
.cards-full-container {
  width: 100%;
  padding: 0 32px;
}

/* DESTAQUES */
.destaques-area {
  margin-bottom: 32px;
}

.destaque-header {
  margin-bottom: 18px;
}

.destaque-title {
  font-size: 1.4rem;
  font-weight: 700;
  color: #fff;
}

.destaque-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* CARDS NORMAIS */
.carros-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(450px, 1fr));
  gap: 20px;
}

.carros-grid > *,
.destaque-grid > * {
  width: 100%;
}

/* SKELETON */
.skeleton-card {
  height: 300px;
  border-radius: 16px;
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.2);
}

/* RESPONSIVO */
@media (max-width: 1200px) {
  .destaque-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .cards-full-container {
    padding: 0 24px;
  }
}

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
  }

  .destaque-grid {
    grid-template-columns: 1fr;
  }

.carros-grid {
  grid-template-columns: repeat(auto-fit, minmax(360px, 1fr));
}

  .cards-full-container {
    padding: 0 16px;
  }
}
</style>