<template>
    <div class="radio-container">
        <h3>
            <form-label
                :label-text="labelText"
                :has-error="hasError"
                :label-for="labelFor"
            />
        </h3>

        <div class="choices-list" :id="labelFor">
            <div v-for="option in radioOptions" class="radio-choice">
                <input type="radio" :id="`${uid}-${option}`" :value="option" v-model="picked" />
                <label :for="`${uid}-${option}`" style="font-size: small;">{{option}}</label>
            </div>
        </div>
    </div>
</template>

<script>
import FormLabel from './FormLabel.vue';
export default {
    components: {
        FormLabel
    },
    setup() {
        return { uid: useId() }
    },
    data() {
      return {
        picked: '',
      }
    },
    props: {
        labelText: {type: String, required: true},
        radioOptions: {type: Array, required: true},
        hasError: {type: Boolean, default: false},
        labelFor: {type: String, required: true}
    },
    emits: ['update:modelValue', 'clear-error'],
    watch: {
        picked(val) {
            this.$emit('update:modelValue', val)
            this.$emit('clear-error')
        }
    }
  }
</script>

<style scoped>
.radio-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    line-height: calc(var(--notebook-line-height) + 1px);
}
.choices-list {
    display: flex;
    flex-direction: row;
    align-items: center;
    gap: 0.5rem;
}

input[type="radio"] {
    display: none;
}

label {
    cursor: pointer;
    padding: 0 10px;
    opacity: 80%;
    position: relative;
}

input[type="radio"]:checked + label {
    text-shadow: 0 0 0.6px currentColor;
    opacity: 100%;
}

input[type="radio"]:checked + label::after {
    content: '';
    position: absolute;
    bottom: -2px;
    left: 10px;
    right: 10px;
    height: 2px;
    background-color: rgba(255, 0, 0, 0.25);
}
.radio-choice {
    cursor: pointer;
    white-space: nowrap;
}
h3 {
    font-weight: 400;
    font-size: large;
}
</style>