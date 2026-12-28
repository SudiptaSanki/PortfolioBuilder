import { mount } from 'svelte';
import App from './App.svelte';
import './styles/fonts.css';
import './styles/tokens.css';
import './styles/app.css';
import './styles/chrome.css';
import './styles/panels.css';
import './styles/dialogs.css';
import './styles/fallback.css';

const app = mount(App, { target: document.getElementById('app') });
export default app;
