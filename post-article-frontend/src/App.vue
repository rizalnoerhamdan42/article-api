<template>
  <div>
    <nav class="navbar navbar-expand-lg navbar-dark bg-dark">
      <div class="container-fluid">
        <a class="navbar-brand fw-bold" href="#">Article Dashboard</a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarsExampleDefault">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarsExampleDefault">
          <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          <li class="nav-item"><router-link class="nav-link" to="/">All Posts</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/add">Add New</router-link></li>
          <li class="nav-item"><router-link class="nav-link" to="/preview">Preview</router-link></li>
        </ul>
        </div>
      </div>
    </nav>


    <div class="container py-4">
      <router-view />
    </div>
  </div>
</template>


<script>
  export default { name: 'App' }
</script>






