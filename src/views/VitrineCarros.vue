<template>
  <div class="page-container">
    <div class="container-fluid">
      <div class="page-header mb-5">
        <h1 class="page-title">
          <i class="bi bi-car-front-fill me-3"></i>
          Carros
        </h1>
      </div>

      <div class="card mb-4 filter-card">
        <div class="card-body">
          <div class="row g-3">
            <div class="col-md-4">
              <input
                v-model="filtros.busca"
                type="text"
                class="form-control custom-input"
                placeholder="Buscar carros..."
                @input="aplicarFiltros"
              />
            </div>

            <div class="col-md-3">
              <select
                v-model="filtros.categoria"
                class="form-select custom-input"
                @change="aplicarFiltros"
              >
                <option value="">Todas as categorias</option>
                <option v-for="cat in CATEGORIAS" :key="cat" :value="cat">
                  {{ cat }}
                </option>
              </select>
            </div>

            <div class="col-md-2">
              <select
                v-model="filtros.ordenar"
                class="form-select custom-input"
                @change="aplicarFiltros"
              >
                <option value="ano">Ano</option>
                <option value="marca">Marca</option>
                <option value="preco">Preço</option>
              </select>
            </div>

            <div class="col-md-2">
              <select
                v-model="filtros.ordem"
                class="form-select custom-input"
                @change="aplicarFiltros"
              >
                <option value="desc">Decrescente</option>
                <option value="asc">Crescente</option>
              </select>
            </div>

            <div class="col-md-1">
              <button class="btn btn-outline-secondary custom-reset-btn w-100" @click="limparFiltros">
                <i class="bi bi-x-circle"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div v-if="carregando" class="text-center py-5">
        <div class="spinner-border text-primary"></div>
        <p class="text-white-50 mt-3">Carregando carros...</p>
      </div>

      <div v-else-if="carrosFiltrados.length === 0" class="text-center py-5">
        <i class="bi bi-inbox display-1 text-muted"></i>
        <p class="text-white-50 mt-3">Nenhum carro encontrado</p>
      </div>

      <div v-else class="row g-4">
        <div
          v-for="carro in carrosFiltrados"
          :key="carro.id"
          class="col-md-4 col-lg-3"
        >
          <div class="card h-100 produto-card item-card">
            <img
              :src="carro.imagem_url || 'https://via.placeholder.com/300x200'"
              class="card-img-top"
              :alt="`${carro.marca} ${carro.modelo}`"
              style="height: 200px; object-fit: cover;"
            >

            <div class="card-body">
              <h5 class="card-title item-title">
                {{ `${carro.marca || ''} ${carro.modelo || ''}`.trim() }}
              </h5>

              <p class="card-text item-text small">
                {{ truncateText(carro.descricao, 80) }}
              </p>

              <div class="d-flex justify-content-between align-items-center mb-3">
                <strong class="text-primary">{{ formatCurrency(carro.preco) }}</strong>
                <span :class="['badge', `bg-${getEstoqueStatus(carro.estoque).cor}`]">
                  Estoque: {{ carro.estoque }}
                </span>
              </div>

              <div class="d-flex gap-2">
                <a
                  v-if="carro.link_compra"
                  :href="carro.link_compra"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="btn btn-sm btn-primary flex-grow-1"
                >
                  <i class="bi bi-box-arrow-up-right me-1"></i>
                  Ver link de compra
                </a>

                <button
                  v-else
                  class="btn btn-sm btn-outline-secondary flex-grow-1"
                  disabled
                >
                  Link indisponível
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import CarroService from '@/services/CarroService'
import { CATEGORIAS } from '@/utils/constants'
import { formatCurrency, truncateText } from '@/utils/formatters'
import { debounce } from '@/utils/helpers'

const carros = ref([])
const carregando = ref(false)

const filtros = ref({
  busca: '',
  categoria: '',
  ordenar: 'ano',
  ordem: 'desc'
})

const getEstoqueStatus = (estoque) => {
  if (estoque === 0) return { cor: 'danger' }
  if (estoque < 5) return { cor: 'danger' }
  if (estoque < 10) return { cor: 'warning' }
  return { cor: 'success' }
}

const carregarCarros = async () => {
  try {
    carregando.value = true
    carros.value = await CarroService.listarPublicos()
  } catch (error) {
    console.error('Erro ao carregar vitrine:', error)
    carros.value = []
  } finally {
    carregando.value = false
  }
}

const carrosFiltrados = computed(() => {
  let lista = [...carros.value]

  if (filtros.value.busca) {
    const busca = filtros.value.busca.toLowerCase()
    lista = lista.filter(carro =>
      `${carro.marca || ''} ${carro.modelo || ''} ${carro.descricao || ''}`
        .toLowerCase()
        .includes(busca)
    )
  }

  if (filtros.value.categoria) {
    lista = lista.filter(carro => carro.categoria === filtros.value.categoria)
  }

  lista.sort((a, b) => {
    const campo = filtros.value.ordenar
    const ordem = filtros.value.ordem === 'asc' ? 1 : -1

    let valorA = a[campo]
    let valorB = b[campo]

    if (campo === 'marca') {
      valorA = (valorA || '').toString().toLowerCase()
      valorB = (valorB || '').toString().toLowerCase()
    } else {
      valorA = Number(valorA) || 0
      valorB = Number(valorB) || 0
    }

    if (valorA < valorB) return -1 * ordem
    if (valorA > valorB) return 1 * ordem
    return 0
  })

  return lista
})

const aplicarFiltros = debounce(() => {}, 300)

const limparFiltros = () => {
  filtros.value = {
    busca: '',
    categoria: '',
    ordenar: 'ano',
    ordem: 'desc'
  }
}

onMounted(() => {
  carregarCarros()
})
</script>

<style scoped>
.page-container {
  padding-top: 50px;
  padding-bottom: 50px;
  min-height: 100vh;
}

.filter-card,
.produto-card {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-xl);
}

.custom-input {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  color: var(--text-primary);
  padding: 0.75rem 1rem;
  border-radius: var(--border-radius-lg);
}

.custom-input,
.custom-input option {
  color: var(--text-primary);
  background-color: var(--bg-secondary);
}

.item-title {
  color: var(--text-primary);
}

.item-text {
  color: var(--text-muted) !important;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 3rem;
}

.page-title {
  color: var(--text-primary);
  font-size: 2.5rem;
  font-weight: 700;
  letter-spacing: -0.05em;
}

.produto-card {
  transition: transform var(--transition-normal);
  box-shadow: var(--shadow-md);
  border-radius: var(--border-radius-xl);
}

.produto-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.3);
}

.custom-reset-btn {
  border-radius: var(--border-radius-lg);
}
</style>