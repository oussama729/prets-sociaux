<template>
  <div class="overflow-x-auto bg-white shadow-md rounded-lg w-full">
    <table class="table table-zebra w-full text-base">
      <thead class="bg-gray-100 text-black">
        <tr>
          <th class="text-sm font-bold">Employé</th>
          <th class="text-sm font-bold">Montant prêté</th>
          <th class="text-sm font-bold">Mensualité</th> 
          <th class="text-sm font-bold">Déjà remboursé</th>
          <th class="text-sm font-bold">Reste à payer</th>
          <th class="text-sm font-bold">Mois payés</th>
          <th class="text-sm font-bold">Retard</th>
        </tr>
      </thead>

      <tbody>
        <tr v-for="loan in loans" :key="loan.id">
          <td>{{ loan.nom }} {{ loan.prenom }}</td>

          <td class="font-semibold">
            {{ loan.montant.toLocaleString() }} DZD
          </td>

           <td class="text-info font-semibold">
      {{ loan.mensualite.toLocaleString() }} DZD
    </td>

          <td class="text-success">
            {{ loan.rembourse.toLocaleString() }} DZD
          </td>

          <td class="text-warning">
            {{ loan.reste.toLocaleString() }} DZD
          </td>

          <td>
            {{ loan.moisPayes }}
          </td>

          <td>
            <span
              class="badge"
              :class="loan.retard ? 'badge-error' : 'badge-success'"
            >
              {{ loan.retard ? 'Oui' : 'Non' }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({
  loans: Array
})
</script>
