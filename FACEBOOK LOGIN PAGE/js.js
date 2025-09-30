$(document).ready(function(){
    $('#signup').validate({
        rules:{
            fname:{
                required:true,
                minlength:5,
            },
            sname:{
                required:true,
                minlength:5,
            },
            num:{
                required:true,
                minlength:10,
            },
            pass:{
                required:true,
                minlength:8,
            },
            day:{
            required: true,
            },
            month:{
                required:true
            },
            year:{
                required:true
            },
            gender:{
                required:true 
            }



        } 
    })
});