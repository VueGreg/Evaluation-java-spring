<script setup>
import Tasks from '@/components/Tasks.vue';
import { useRouter } from 'vue-router'

const router = useRouter()
const token = localStorage.getItem("user_name")

function logout() {
  //localStorage.removeItem('token')
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 text-center">
      <h1 class="text-2xl font-bold text-gray-800 mb-6">Bienvenue {{ token }}</h1>
      <button
        type="button"
        @click="logout"
        class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
      >
        Se déconnecter
      </button>
    </div>
    <Tasks/>
  </div>
</template>
