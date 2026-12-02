<template>
    <label :for="labelFor" :class="hasError? 'error' : '' ">{{labelText}}{{ hasError? "*" : "" }}</label>
</template>

<script>
export default {
    props: {
        labelText: {type: String, required: true},
        hasError: {type: Boolean, default: false},
        labelFor: {type: String, default:""}
    }
}
</script>

<style scoped>
label {
    color: var(--title-color);
    font-size: medium;
}
.error {
    color: red;
}
</style>
