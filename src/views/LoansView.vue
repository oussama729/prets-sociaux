<template>
  <div class="bg-white min-h-screen px-10 py-6 w-full">
     
 <Breadcrumb
      section="Prêts sociaux"
      page="Demandes"
    />
    
  

    <!-- Header -->
  <div class="flex justify-between items-center mb-6">
  <h1 class="text-3xl font-bold text-black">
    Demandes de prêts sociaux
  </h1>

  <button class="btn btn-primary text-base">
    + Nouvelle demande de prêt
  </button>
</div>

    <!-- Tabs -->
    <TabsFilter v-model="activeTab" />

    <!-- Table -->
    <!-- Tables -->
<LoanTable
  v-if="activeTab !== 'Suivi des remboursements'"
  :loans="filteredLoans"
/>

<RepaymentTable
  v-else
  :loans="loansWithRepayment"
/>

  </div>
</template>

<script setup>
                import { ref, computed } from "vue"
                  import TabsFilter from "@/components/TabsFilter.vue"
                    import LoanTable from "@/components/LoanTable.vue"
                        import Breadcrumb from "../components/Breadcrumb.vue"
                        import RepaymentTable from "../components/RepaymentTable.vue"

                        const activeTab = ref("Liste des demandes")

            const loans = ref([
              {
                id: 1,
                structure: "B110",
                numero: 1224,
                matricule: 124129,
                nom: "Aicha",
                prenom: "Benziane",
                fonction: "Comptable",
                date: "25/05/2023",
                montant: 75000,
                mensualite: 5000,
    duree: 15,
    paiements: [
      { mois: "01/2023", paye: true },
      { mois: "02/2023", paye: true },
      { mois: "03/2023", paye: false },
    ],
                statut: "En cours",
              
              },
              {
                id: 2,
                structure: "B111",
                numero: 1225,
                matricule: 124130,
                nom: "Omar",
                prenom: "Djebab",
                fonction: "Maçon",
                date: "26/05/2023",
                montant: 70000,
                 mensualite: 7000,
    duree: 20,
    paiements: [{ mois: "01/2023", paye: true },
      { mois: "02/2023", paye: true },
    { mois: "03/2023", paye: true },
      { mois: "04/2023", paye: true },
      { mois: "05/2023", paye: true },
      { mois: "06/2023", paye: true },
      { mois: "07/2023", paye: true },
      { mois: "08/2023", paye: true },
      { mois: "09/2023", paye: true },
      { mois: "10/2023", paye: true },
      
    
    
    
    
    
    
    
    
    ],
                statut: "Acceptée"
              },
              {
                id: 3,
                structure: "B113",
                numero: 1227,
                matricule: 124132,
                nom: "Fatima",
                prenom: "Zahraoui",
                fonction: "Responsable RH",
                date: "27/05/2023",
                montant: 130000,
                mensualite: 5000,
    duree: 10,
    paiements: [
      { mois: "01/2023", paye: true },
      { mois: "02/2023", paye: true },
      { mois: "03/2023", paye: false },
    ],
                statut: "Refusée"
              },
              {
                id: 4,
                structure: "B114",
                numero: 1228,
                matricule: 124133,
                nom: "Malik",
                prenom: "Tahar",
                fonction: "Ferrailleur",
                date: "28/05/2023",
                montant: 200000,
                mensualite: 5000,
    duree: 100,
    paiements: [
      { mois: "01/2023", paye: true },
      { mois: "02/2023", paye: true },
      
    ],
                statut: "Acceptée"
              }
            ])

            const filteredLoans = computed(() => {
              if (activeTab.value === "Accordées")
                return loans.value.filter(l => l.statut === "Acceptée")

              if (activeTab.value === "Refusées")
                return loans.value.filter(l => l.statut === "Refusée")

              if (activeTab.value === "En cours de traitement")
                return loans.value.filter(l => l.statut === "En cours")

              return loans.value
            });

            const loansWithRepayment = computed(() => {
  return loans.value.map(loan => {
    const payes = loan.paiements.filter(p => p.paye)
    const rembourse = payes.length * loan.mensualite
    const reste = Math.max(0, loan.montant - rembourse)
    const retard = loan.paiements.some(p => !p.paye)

    return {
      ...loan,
      rembourse,
      reste,
      retard,
      moisPayes: `${payes.length}/${loan.duree}`,
    }
  })
})


</script>



   

