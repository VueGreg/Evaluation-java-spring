<script setup>
import { ref } from 'vue'
import { addTask } from '@/services/TaskService'

const isOpen = ref(false)
const newTitle = ref('')
const newDescription = ref('')

const emit = defineEmits(['add'])

function openModal() {
  isOpen.value = true
}

function closeModal() {
  isOpen.value = false
  newTitle.value = ''
  newDescription.value = ''
}

async function handleAddTask() {
  if (!newTitle.value.trim()) {
    alert("Le titre est obligatoire")
    return
  }

  try {
    const createdTask = await addTask({
      title: newTitle.value.trim(),
      description: newDescription.value.trim(),
    })

    emit('add', createdTask)
    closeModal()
  } catch (error) {
    alert('Erreur lors de la création de la tâche : ' + error.message)
  }
}
</script>

<template>
  <div>
    <button @click="openModal" class="my-8 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
      + Ajouter une tâche
    </button>

    <div v-if="isOpen" class="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white p-6 rounded-xl shadow-lg w-full max-w-md">
        <h3 class="text-lg font-semibold mb-4">Nouvelle tâche</h3>

        <input
          v-model="newTitle"
          type="text"
          placeholder="Titre"
          class="w-full border px-4 py-2 rounded-lg mb-4 focus:outline-none focus:ring"
          required
        />
        <textarea
          v-model="newDescription"
          placeholder="Description"
          class="w-full border px-4 py-2 rounded-lg mb-4 focus:outline-none focus:ring"
        ></textarea>

        <div class="flex justify-end gap-2">
          <button @click="closeModal" class="px-4 py-2 text-gray-600 hover:underline">Annuler</button>
          <button @click="handleAddTask" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
            Ajouter
          </button>
        </div>
      </div>
    </div>
  </div>
</template>