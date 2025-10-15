if('serviceWorker' in navigator){
    window.addEventListener('load',function(){
        this.navigator.serviceWorker.register('assets/sw.js')
        .then(function(){
            log('Service Worker registered!');
        })
        .catch(function(err){
            console.log('Service Worker failed!:(',err);
        });
    });
    
    }