import { mount } from 'svelte';
import './styles/fonts.css';
import './styles/main.css';
import App from './App.svelte';

mount(App, { target: document.getElementById('app') });
document.documentElement.dataset.app = 'maru';
window.__maruReady = true;
