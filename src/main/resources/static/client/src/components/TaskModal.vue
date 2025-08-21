<script setup>
import { ref } from 'vue'

const isOpen = ref(false)
const newTask = ref('')

const emit = defineEmits(['add'])

function openModal() {
  isOpen.value = true
}

function closeModal() {
  isOpen.value = false
  newTask.value = ''
}

function addTask() {
  if (!newTask.value.trim()) return

  emit('add', {
    id: Date.now(),
    title: newTask.value.trim(),
    done: false,
  })
  closeModal()
}
</script>

<template>
  <div>
    <button
      @click="openModal"
      class="mb-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
    >
      + Ajouter une tâche
    </button>

    <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <h3 class="text-lg font-semibold mb-4">Nouvelle tâche</h3>

        <input
          v-model="newTask"
          type="text"
          placeholder="Ex : Réviser Spring Boot"
          class="w-full border px-4 py-2 rounded-lg mb-4 focus:outline-none focus:ring"
        />

        <div class="flex justify-end gap-2">
          <button @click="closeModal" class="px-4 py-2 text-gray-600 hover:underline">Annuler</button>
          <button @click="addTask" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Ajouter
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
