const inst = Vue.createApp({

    data(){
        return {
            personajes:[],
            seleccionarCategoria:'Todos',
            busqueda:'',
            productoSeleccionado:{}
        }
    },

    created(){
        this.cargarPersonajes();
    },

    methods:{
        cargarPersonajes(){
            axios.get("https://fakestoreapi.com/products")
            .then(respuesta=>{
                this.personajes = respuesta.data;
            });
        },

        filtrarPorCategoria(categoria){
            this.seleccionarCategoria = categoria;
        },

        verDetalle(producto){
            this.productoSeleccionado = { ...producto };
        }
    },

    computed:{
        productosFiltrados(){
            return this.personajes.filter(producto => {

                const coincideNombre = producto.title
                    .toLowerCase()
                    .includes(this.busqueda.toLowerCase());

                const coincideCategoria =
                    this.seleccionarCategoria === 'Todos' ||
                    producto.category === this.seleccionarCategoria;

                return coincideNombre && coincideCategoria;
            });
        },

        cantidadConMil(){
    if(!this.productoSeleccionado.price) return 0;

    const precio = Number(this.productoSeleccionado.price);

    return Math.floor(1000 / precio);
}

    }

});

inst.mount("#contenedor");
