<script setup>
    import { reactive } from 'vue'
    import { useRouter, RouterLink } from 'vue-router'

    const router = useRouter()

    const form = reactive({
      email: '',
      password: '',
    })

  async function login() {
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      })

      if (!response.ok) {
        const errorData = await response.json()
        alert('Erreur : ' + (errorData.message || response.statusText))
        return
      }

      const user = await response.json()

      const token = user.token
      const name = user.name
      const id = user.id
      localStorage.setItem("access_token", token)
      localStorage.setItem("user_name", name)
      localStorage.setItem("user_id", id)

      router.push('/dashboard')

    } catch (error) {
      alert('Erreur serveur : ' + error.message)
    }
  }

</script>

<template>
  <div class="min-h-screen flex items-center justify-center bg-gray-50 p-6">
    <div class="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
      <h2 class="text-2xl font-bold text-gray-800 mb-6 text-center">Connexion</h2>
      <form @submit.prevent="login">
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1" for="email">Email</label>
          <input
            id="email"
            v-model="form.email"
            type="email"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>
        <div class="mb-4">
          <label class="block text-sm font-medium text-gray-700 mb-1" for="password">Mot de passe</label>
          <input
            id="password"
            v-model="form.password"
            type="password"
            required
            class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring focus:ring-blue-200"
          />
        </div>
        <button
          type="submit"
          class="w-full bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
        >
          Se connecter
        </button>
      </form>

      <p class="mt-6 text-center text-sm text-gray-600">
        Pas encore de compte ?
        <RouterLink to="/register" class="text-blue-600 hover:underline">Créer un compte</RouterLink>
      </p>
    </div>
  </div>
</template>