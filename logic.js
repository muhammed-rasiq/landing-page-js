class Landing{
    //properties

    database ={
        'milan':{username:'milan',password:'milan123'},
        'manu':{username:'manu',password:'manu123'},
        'mini':{username:'mini',password:'mini123'}
    }

    //method - store Data

    saveData(){
        if(this.database){
            localStorage.setItem('database',JSON.stringify(this.database))

        }
    }
    // methode - get data

    getData(){
        let content = JSON.parse(localStorage.getItem('database'))
        
    }

    //methode register 
    register(){
        console.log(regUser.value)
        console.log(regPass)

        if(regUser.value== ""|| regPass.value==""){
            alert('please fill the form completly')
        }else{
            this.getData()
            if(regUser.value in this.database){
                alert('User already exist. please login')
                window.location='login.html'
            }else{
                this.database[regUser.value]=
                {username:regUser.value, password:regPass.value}
                this.saveData()
                alert('registration succesfull')
                window.location='login.html'
            }
        }
    }

    // method 

    login(){
        console.log(logiUser.value)
        console.log(logiPass.value)

        if(logiUser.value== "" || logiPass.value==""){
            alert('please the form completely')
        }else{
            this.getData()
            if(logiUser.value in this.database){
                if(this.database[logiUser.value].password==logiPass.value){
                    localStorage.setItem('user',logiUser.value)
                    alert('login successfully')
                    window.location="home.html"
                }else{
                    alert('incorent username or password')
                }
            }else{
                alert('user doesnot exit')
            }
        }
    
    }

    



}

const obj = new Landing
obj.getData()
