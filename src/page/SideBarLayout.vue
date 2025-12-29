<script setup></script>
<template>
  <ul v-if="can('Dev') | is('Dev')">
    <div class="divider"></div>

    <li class="text-md text-red-500 font-bold">HelloDev</li>
    <li>
      <a
        :href="route('helloword.dashboard')"
        :class="{ active: route().current('helloword.dashboard') }"
      >
        <i class="material-symbols-rounded">dashboard</i>
        TABLEAU DE BORD
      </a>
    </li>
    <li>
      <a
        :href="route('helloword.example')"
        :class="{ active: route().current('helloword.example') }"
      >
        <i class="material-symbols-rounded">pets</i>
        HelloWord
      </a>
    </li>
    <li>
      <label for="underconstruction_modal">
        <i class="material-symbols-rounded">handyman</i>
        Underconstruction
      </label>
    </li>
  </ul>
</template>
