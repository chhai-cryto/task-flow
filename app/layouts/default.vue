<template>
  <div class="flex min-h-screen flex-col">
    <AppHeader />

    <div class="flex flex-1 flex-col md:flex-row">
      <AppSidebar />
      <main class="min-w-0 flex-1 p-4 md:p-8">
        <div class="mx-auto max-w-6xl">
          <slot />
        </div>
      </main>
    </div>

    <AppFooter />
  </div>
</template>