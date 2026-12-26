import conf from "../conf/conf.js";

import { Client, Account ,ID} from "appwrite";

export class AuthService {
  client = new Client();
  account;
  //account = new Account(this.client);account banane se pehle end point set krne the 
  //appwrite ke mutabik lekin ham kyu resource ka waste kre to tb hi call ho jb koi obj bane
  //aur hame pta hai obj bante hi jo chlana hai wo ham constructor se krte hai
  constructor() {
      this.client
          .setEndpoint(conf.appwriteUrl)
          .setProject(conf.appwriteProjectId);

      this.account = new Account(this.client);

}
  //ye account create krne ke liye abhi appwrite ke hisab se hai jb change krna hoga bs andar
  //ka change krdenge unko .create(user_unique_id,email,password) chahiye
  async createAccount({email, password, name}) {
      try {
          // const userAccount = await this.account.create(ID.unique(), email, password,name);
          const userAccount = await this.account.create({
                            userId: ID.unique(),
                            email: email,
                            password: password,
                            name: name
                        });
          if (userAccount) {
              //agr userAccount ban gaya to login krwa do
              //return userAccount;
              //const session = await this.account.createEmailPasswordSession(email, password);
              const session = await this.account.createEmailPasswordSession({
                                  email:email,
                                  password:password
                              })
              return session;
          }

          else {
              return userAccount;
          }
      } catch (error) {
          throw error;
      }
  }

  async login({email, password}) {
      try {
          const session = await this.account.createEmailPasswordSession({email, password});
          return session;
      } catch (error) {
          throw error;
      } 
  }

  async getCurrentUser() {
      try {
          const user = await this.account.get();
          return user;
      } catch (error) {
          console.log("Appwrite getCurrentUser error", error);
      }

      return null;//is baar hamne if else nahi kiye to agr kuch problem aayi to null return krdega
  }

  async logout(){
    try {

        await this.account.deleteSessions();//Sessions islie taki jitne bhi browser se kre logout ho jaye

    } catch(error){
        console.log("appwrite service::logout::error::",error);
      }
   

  }
}

const authservice = new AuthService();//object banaya 
export default authservice;