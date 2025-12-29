<template>
  <div class="overflow-x-auto bg-white shadow-md rounded-lg w-full">


   <table class="table table-zebra w-full text-base">


      <thead class="bg-gray-100 text-black">
  <tr>
    <th class="text-sm font-bold">Structure</th>
    <th class="text-sm font-bold">N° Demande</th>
    <th class="text-sm font-bold">Matricule</th>
    <th class="text-sm font-bold">Nom</th>
    <th class="text-sm font-bold">Prénom</th>
    <th class="text-sm font-bold">Fonction</th>
    <th class="text-sm font-bold">Date Demande</th>
    <th class="text-sm font-bold">Montant demandé</th>
    <th class="text-sm font-bold">Statut</th>
  </tr>
</thead>


      <tbody>
        <tr v-for="loan in loans" :key="loan.id">
          <td>{{ loan.structure }}</td>
          <td>{{ loan.numero }}</td>
          <td>{{ loan.matricule }}</td>
          <td>{{ loan.nom }}</td>
          <td>{{ loan.prenom }}</td>
          <td>{{ loan.fonction }}</td>
          <td>{{ loan.date }}</td>
          <td class="font-semibold">{{ loan.montant }} DZD</td>
          
          <td>
           <span
  class="badge badge-outline text-sm"
  :class="{
    'badge-info': loan.statut === 'En cours',
    'badge-success': loan.statut === 'Acceptée',
    'badge-error': loan.statut === 'Refusée'
  }"
>

              {{ loan.statut }}
            </span>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
defineProps({ loans: Array });
</script>
