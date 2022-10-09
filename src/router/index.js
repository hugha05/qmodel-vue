import Vue from 'vue'
import Router from 'vue-router'
import HelloWorld from '@/components/HelloWorld'
import NewContact from '@/components/NewContact'
import QModelViewer from '@/components/QModelViewer'
Vue.use(Router)

export default new Router({
    routes: [{
            path: '/',
            name: 'HelloWorld',
            component: HelloWorld
        },
        {
            path: '/newcontact', //
            name: 'NewContact',
            component: NewContact
        },
        {
            path: '/qmodelviewer', //
            name: 'QModelViewer',
            component: QModelViewer
        }
    ]
})