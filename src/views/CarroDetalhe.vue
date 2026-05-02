<template>
  <div v-if="carro" class="detalhe-container">

    <!-- Header Hero -->
    <section class="detalhe-hero">
      <div class="container">
        <div class="row align-items-center">
          <div class="col-lg-6">
            <nav class="breadcrumb-nav">
              <router-link to="/vitrine" class="breadcrumb-link">
                <i class="fas fa-arrow-left me-2"></i>Vitrine
              </router-link>
            </nav>

            <h1 class="detalhe-titulo">
              {{ carro.marca }} {{ carro.modelo }}
            </h1>

            <div class="detalhe-preco-hero">
              {{ formatarPreco(carro.preco) }}
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Conteúdo Principal -->
    <section class="detalhe-main">
      <div class="container">
        <div class="row g-5">
          <!-- Imagens e Galeria -->
          <div class="col-lg-7">
            <div class="galeria-container">
              <div class="imagem-principal">
                <img 
                  :src="carro.imagem_url || '/placeholder-carro.jpg'" 
                  :alt="carro.modelo"
                  class="img-principal"
                >
                <div class="favorito-btn" @click="toggleFavorito">
                  <i :class="favorito ? 'fas' : 'far' + ' fa-heart'"></i>
                </div>
              </div>
            </div>
          </div>

          <!-- Informações -->
          <div class="col-lg-5">
            <div class="info-card">
              <div class="info-header">
                <span class="categoria-badge" :class="categoriaClass">
                  {{ carro.categoria }}
                </span>
                <div class="preco-principal">
                  {{ formatarPreco(carro.preco) }}
                </div>
              </div>

              <div class="info-specs-grid">
                <div class="spec-item">
                  <i class="fas fa-calendar-alt"></i>
                  <div>
                    <span>Ano</span>
                    <strong>{{ carro.ano }}</strong>
                  </div>
                </div>
                <div class="spec-item">
                  <i class="fas fa-tachometer-alt"></i>
                  <div>
                    <span>Km</span>
                    <strong>{{ formatarKm(carro.quilometragem) }}</strong>
                  </div>
                </div>
                <div class="spec-item">
                  <i class="fas fa-cog"></i>
                  <div>
                    <span>Combustível</span>
                    <strong>{{ carro.combustivel }}</strong>
                  </div>
                </div>
                <div class="spec-item">
                  <i class="fas fa-gas-pump"></i>
                  <div>
                    <span>Transmissão</span>
                    <strong>{{ carro.cambio }}</strong>
                  </div>
                </div>
              </div>

              <!-- Botões de Ação -->
              <div class="acao-buttons">
                <a :href="whatsappUrl" class="btn btn-whatsapp-lg" target="_blank">
                  <i class="fab fa-whatsapp me-2"></i>
                  Falar no WhatsApp
                </a>
                <button class="btn btn-secondary-lg" @click="agendarTestDrive">
                  <i class="fas fa-car me-2"></i>
                  Link de compra
                </button>
              </div>

              <!-- Descrição -->
              <div class="descricao-section" v-if="carro.descricao">
                <h5>Descrição</h5>
                <p class="descricao-text">{{ carro.descricao }}</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Ficha Técnica -->
        <div class="ficha-tecnica" v-if="carro.ficha_tecnica">
          <h3>Ficha Técnica Completa</h3>
          <div class="row g-4">
            <div v-for="(valor, chave) in carro.ficha_tecnica" :key="chave" class="col-lg-4 col-md-6">
              <div class="ficha-item">
                <h6>{{ formatarChave(chave) }}</h6>
                <p>{{ valor }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Final -->
    <section class="cta-detalhe">
      <div class="container">
        <div class="cta-content">
          <h3>Interessado neste veículo?</h3>
          <p>Receba uma proposta personalizada em até 2 horas</p>
          <a :href="whatsappUrl" class="btn btn-whatsapp-xl" target="_blank">
            <i class="fab fa-whatsapp me-2"></i>
            Quero esta oferta!
          </a>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import axios from 'axios'

const route = useRoute()
const router = useRouter()

const carro = ref(null)
const loading = ref(true)
const favorito = ref(false)

// categoria segura
const categoriaClass = computed(() => {
  const categorias = {
    SUV: 'bg-warning',
    Sedan: 'bg-info',
    Coupe: 'bg-danger',
    Hatch: 'bg-success',
    Picape: 'bg-primary'
  }
  return categorias[carro.value?.categoria] || 'bg-secondary'
})

// whatsapp
const whatsappUrl = computed(() => {
  if (!carro.value) return '#'

  const message = `Olá! Tenho interesse no ${carro.value.marca} ${carro.value.modelo} ${carro.value.ano}.`
  return `https://wa.me/5588999999999?text=${encodeURIComponent(message)}`
})

// preço
const formatarPreco = (preco) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(preco || 0)
}

// km
const formatarKm = (km) => {
  return (km || 0).toLocaleString('pt-BR') + ' km'
}

// 🔥 BUSCAR CARRO PUBLICO
const carregarCarro = async () => {
  try {
    loading.value = true

    const response = await axios.get(
      `http://localhost:5000/api/public/carros/${route.params.id}`
    )

    carro.value = response.data

  } catch (error) {
    console.error('Erro ao carregar carro:', error)

    // volta pra vitrine se não existir
    router.push('/vitrine')
  } finally {
    loading.value = false
  }
}

const toggleFavorito = () => {
  favorito.value = !favorito.value
}

const linksCompra = {
  1: 'https://seulink.com/ford-mustang',
  2: 'https://seulink.com/lamborghini-huracan',
  3: 'https://seulink.com/bmw-m4',
  4: 'https://www.webmotors.com.br/carros/ce/honda/civic/20-di-vtec-turbo-gasolina-type-r-manual?tipoveiculo=carros&estadocidade=Cear%C3%A1&marca1=honda&modelo1=civic&versao1=20-di-vtec-turbo-gasolina-type-r-manual&page=1',
  5: 'https://seulink.com/tesla',
  8: 'https://www.webmotors.com.br/carros/ce/bmw/320i?tipoveiculo=carros&estadocidade=Cear%C3%A1&marca1=bmw&modelo1=320i&page=1',
  9: 'https://www.webmotors.com.br/carros/estoque/audi/q3?tipoveiculo=carros&marca1=audi&modelo1=q3&page=1',
 16: 'https://www.olx.com.br/autos-e-pecas/carros-vans-e-utilitarios/nissan/gt-r',
  15: 'https://www.webmotors.com.br/carros/ce/lamborghini/aventador?tipoveiculo=carros&estadocidade=Cear%C3%A1&marca1=lamborghini&modelo1=aventador&page=1',
  10: 'https://www.ford.com.br/picapes/maverick/',
  11: 'https://www.webmotors.com.br/carros/estoque/lamborghini/huracan?tipoveiculo=carros&marca1=lamborghini&modelo1=huracan&page=1',
  13: 'https://www.webmotors.com.br/carros/estoque/toyota/supra?tipoveiculo=carros&marca1=toyota&modelo1=supra&page=1'
}

const agendarTestDrive = () => {
  const link = linksCompra[carro.value?.id]

  if (!link) {
    alert('Link de compra ainda não cadastrado para este carro.')
    return
  }

  window.open(link, '_blank')
}

onMounted(() => {
  carregarCarro()
})
</script>

<style scoped>
.detalhe-container {
  background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
  color: white;
  min-height: 100vh;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
}

.detalhe-hero {
  padding: 4rem 0;
  background: linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)),
              url('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80') center/cover;
}

.breadcrumb-nav {
  margin-bottom: 1.5rem;
}

.breadcrumb-link {
  color: rgba(255,255,255,0.8);
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.breadcrumb-link:hover {
  color: white;
}

.detalhe-titulo {
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 800;
  background: linear-gradient(135deg, #fff 0%, #e0e7ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin-bottom: 1rem;
  line-height: 1.2;
}

.detalhe-preco-hero {
  font-size: clamp(2.5rem, 7vw, 4rem);
  font-weight: 900;
  background: linear-gradient(135deg, #ffd700 0%, #ffed4a 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.galeria-container {
  background: rgba(255,255,255,0.95);
  border-radius: 24px;
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(0,0,0,0.3);
  backdrop-filter: blur(20px);
}

.imagem-principal {
  position: relative;
  height: 500px;
}

.img-principal {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.favorito-btn {
  position: absolute;
  top: 25px;
  right: 25px;
  width: 55px;
  height: 55px;
  background: rgba(255,255,255,0.95);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.3rem;
  color: #ff4757;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  backdrop-filter: blur(20px);
}

.favorito-btn:hover {
  background: #ff4757;
  color: white;
  transform: scale(1.1);
}

.info-card {
  background: rgba(255,255,255,0.95);
  backdrop-filter: blur(20px);
  border-radius: 24px;
  padding: 2.5rem;
  height: fit-content;
  box-shadow: 0 30px 80px rgba(0,0,0,0.2);
  border: 1px solid rgba(255,255,255,0.3);
}

.info-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 2rem;
}

.categoria-badge {
  padding: 0.5rem 1.25rem;
  border-radius: 25px;
  font-size: 0.85rem;
  font-weight: 700;
  color: white;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
}

.preco-principal {
  font-size: 2.8rem;
  font-weight: 900;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.info-specs-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.5rem;
  margin-bottom: 2.5rem;
}

.spec-item {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.spec-item i {
  width: 45px;
  height: 45px;
  border-radius: 12px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.1rem;
}

.spec-item div span {
  font-size: 0.9rem;
  color: #000000;
  display: block;
}

.spec-item div strong {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a2e;
  display: block;
}

.acao-buttons {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 2rem;
}

.btn-whatsapp-lg,
.btn-secondary-lg {
  padding: 1.25rem 2rem;
  border-radius: 16px;
  font-weight: 700;
  font-size: 1.1rem;
  border: none;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
}

.btn-whatsapp-lg {
  background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
  color: white;
  box-shadow: 0 15px 40px rgba(37,211,102,0.4);
}

.btn-whatsapp-lg:hover {
  transform: translateY(-3px);
  box-shadow: 0 25px 60px rgba(37,211,102,0.6);
  color: white;
}

.btn-secondary-lg {
  background: rgba(255,255,255,0.9);
  color: #1a1a2e;
  border: 2px solid rgba(255,255,255,0.3);
}

.btn-secondary-lg:hover {
  background: white;
  transform: translateY(-3px);
  box-shadow: 0 20px 50px rgba(0,0,0,0.15);
}

.descricao-section h5 {
  font-weight: 700;
  color: #1a1a2e;
  margin-bottom: 1rem;
}

.descricao-text {
  color: #555;
  line-height: 1.7;
}

.ficha-tecnica {
  margin-top: 6rem;
  padding: 4rem 0;
}

.ficha-tecnica h3 {
  font-size: 2.5rem;
  font-weight: 800;
  text-align: center;
  margin-bottom: 3rem;
  background: linear-gradient(135deg, #fff 0%, #e0e7ff 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.ficha-item {
  background: rgba(255,255,255,0.1);
  backdrop-filter: blur(20px);
  padding: 2rem;
  border-radius: 20px;
  border: 1px solid rgba(255,255,255,0.2);
  text-align: center;
  transition: all 0.3s ease;
  height: 100%;
}

.ficha-item:hover {
  background: rgba(255,255,255,0.2);
  transform: translateY(-5px);
}

.ficha-item h6 {
  color: rgba(255,255,255,0.8);
  font-size: 0.95rem;
  margin-bottom: 0.5rem;
  font-weight: 600;
}

.ficha-item p {
  font-size: 1.3rem;
  font-weight: 700;
  color: white;
  margin: 0;
}

.cta-detalhe {
  padding: 6rem 0;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
}

.cta-content {
  text-align: center;
  max-width: 700px;
  margin: 0 auto;
}

.cta-content h3 {
  font-size: 2.5rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

.cta-content p {
  font-size: 1.3rem;
  opacity: 0.9;
  margin-bottom: 3rem;
}

.btn-whatsapp-xl {
  background: linear-gradient(135deg, #25D366 0%, #128C7E 100%);
  color: white !important;
  padding: 1.5rem 4rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1.3rem;
  box-shadow: 0 20px 50px rgba(37,211,102,0.4);
  transition: all 0.3s ease;
}

.btn-whatsapp-xl:hover {
  transform: translateY(-5px);
  box-shadow: 0 30px 70px rgba(37,211,102,0.6);
}

/* Responsive */
@media (max-width: 992px) {
  .info-specs-grid {
    grid-template-columns: 1fr;
    
  }
  
  .acao-buttons {
    flex-direction: row;
    flex-wrap: wrap;
  }
  
  .btn-whatsapp-lg,
  .btn-secondary-lg {
    flex: 1;
    min-width: 150px;
  }
}

@media (max-width: 768px) {
  .detalhe-hero {
    text-align: center;
  }
  
  .info-header {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
}
</style>