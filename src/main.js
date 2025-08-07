import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import axios from 'axios';
import VueAxios from 'vue-axios';
import PrimeVue from 'primevue/config';

import DataTable from 'primevue/datatable';
import Column from 'primevue/column';
import ColumnGroup from 'primevue/columngroup';   // optional
import Row from 'primevue/row';                   // optional
import Button from 'primevue/button';
import InputText from 'primevue/inputtext';
import Dropdown from 'primevue/dropdown';
import InputNumber from 'primevue/inputnumber';
import Calendar from 'primevue/calendar';
import Dialog from 'primevue/dialog';
import ToastService from 'primevue/toastservice';
import Toast from 'primevue/toast';
import Checkbox from 'primevue/checkbox';
import InputSwitch from 'primevue/inputswitch';
import InputMask from 'primevue/inputmask';
import RadioButton from 'primevue/radiobutton';
import Tag from 'primevue/tag';
import Chip from 'primevue/chip';
import Avatar from 'primevue/avatar';
import AvatarGroup from 'primevue/avatargroup';
import ProgressSpinner from 'primevue/progressspinner';
import ProgressBar from 'primevue/progressbar';
import Skeleton from 'primevue/skeleton';
import Toolbar from 'primevue/toolbar';
import Sidebar from 'primevue/sidebar';
import Card from 'primevue/card';
import Menu from 'primevue/menu';
import Textarea from 'primevue/textarea';



//import 'primevue/resources/themes/lara-light-blue/theme.css'; // Updated theme
//import 'primevue/resources/primevue.css';                    // Core CSS (note the change from .min.css)
import 'primeicons/primeicons.css';

    const app = createApp(App);
    app.use(VueAxios, axios);
    app.use(PrimeVue);
    app.use(ToastService);
    app.use(router);
    app.component('DataTable', DataTable);
    app.component('Column', Column);
    app.component('ColumnGroup', ColumnGroup);
    app.component('Row', Row);
    app.component('Button', Button);
    app.component('InputText', InputText);
    app.component('Dropdown', Dropdown);
    app.component('InputNumber', InputNumber);
    app.component('Calendar', Calendar);
    app.component('Dialog', Dialog);
    app.component('Toast', Toast);
    app.component('Checkbox', Checkbox);
    app.component('InputSwitch', InputSwitch);
    app.component('InputMask', InputMask);
    app.component('RadioButton', RadioButton);
    app.component('Tag', Tag);
    app.component('Chip', Chip);
    app.component('Avatar', Avatar);
    app.component('AvatarGroup', AvatarGroup);
    app.component('ProgressSpinner', ProgressSpinner);
    app.component('ProgressBar', ProgressBar);
    app.component('Skeleton', Skeleton);
    app.component('Toolbar', Toolbar);
    app.component('Sidebar', Sidebar);
    app.component('Card', Card);
    app.component('Menu', Menu);
    app.component('Textarea', Textarea);


app.mount('#app')



