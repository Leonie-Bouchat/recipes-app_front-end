<template>
    <button @click="$emit('clicked')" type="button" class="add-button">
        +
    </button>
</template>

<style scoped>
.add-button {
    background-color: var(--secondary-bg-color);
    height: 50px;
    width: 50px;
    border-radius: 50%;
    border: 1px solid var(--secondary-bg-color);
    font-weight: bold;
    color: rgb(76, 52, 17);
}
</style>