import conf from "../conf/conf.js";

import { Client, Account , ID, Databases, Storage, Query, TablesDB } from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;
    table;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new TablesDB(this.client);
        this.bucket = new Storage(this.client);
        
    }

    //used slug as unique id for post because we want to use it in url so it should be unique and readable
    //aur featured image me jo ham bucket me is post ki image upload krenge uski id hogi
    //zahir hai na database to relational hai tables wala to usme image thodi hogi to ham usko bucket me upload krenge aur uski id ko database me store krenge
    async createPost({ title, slug, content, featuredimage,status,userid }) {
          try {
            return await this.databases.createRow({
              databaseId:conf.appwriteDatabaseId,
              tableId:conf.appwriteCollectionId,
              rowId:slug,
              data:{ 
              title, 
              content, 
              featuredimage,
              status, 
              userid
              }

          });

          } catch(error){
                console.log("appwrite service::createPost::error::",error);
            }

    }

    //since slug is unique id for post so we take it separately for ease
    async updatePost(slug,{ title, content, featuredimage,status }) {
        try {
            return await this.databases.updateRow({
                    databaseId: conf.appwriteDatabaseId, 
                    tableId:  conf.appwriteCollectionId, 
                    rowId: slug,
                    data:{
                    title,
                    content,
                    featuredimage,
                    status
                  }
              });
        } catch(error){
            console.log("appwrite service::updatePost::error::",error);
        }

    }

    async deletePost(slug) {  
      try {
           await this.databases.deleteRow({
                        databaseId:conf.appwriteDatabaseId, 
                        tableId:conf.appwriteCollectionId, 
                        rowId:slug  
                    });
            return true;
      } catch(error){
          console.log("appwrite service::deletePost::error::",error);
      }
        return false;
    }

    //one post
    async getPost(slug) {
        try {
            return await this.databases.getRow({
                               databaseId: conf.appwriteDatabaseId, 
                               tableId: conf.appwriteCollectionId, 
                                rowId:slug
                              });
        } catch(error){
            console.log("appwrite service::getPost::error::",error);
        }
    }
    //all posts which are active
    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listRows({
                               databaseId: conf.appwriteDatabaseId,
                               tableId: conf.appwriteCollectionId,
                                queries:queries
                              });
        } catch(error){
            console.log("appwrite service::getPosts::error::",error);
        }
        return false;
    }


    //FILE UPLOAD SERVICE


    async uploadFile(file) {
        try {
            const response = await this.bucket.createFile({
                                bucketId:conf.appwriteBucketId, 
                                fileId:ID.unique(), 
                                file:file
                              });
            return response;
        } catch(error){
            console.log("appwrite service::uploadFile::error::",error);
        }
        return false;
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile({
                               bucketId: conf.appwriteBucketId, 
                                fileId:fileId
                              });
            return true;
        } catch(error){
            console.log("appwrite service::deleteFile::error::",error);
        }
        return false;
    }

    //ye puri file nahi hoti like thumbnail hoti hai ya preview hota hai to ye url return krta hai
    getFilePreviewUrl(fileId) {
        try {
            //this.bucket.getFile()
            const preview = this.bucket.getFilePreview({ 
                     bucketId: conf.appwriteBucketId , 
                       fileId: fileId
                      });
            return preview;
        } catch(error){
            console.log("appwrite service::getFilePreviewUrl::error::",error);
        }
    }

    getFileImg(fileId) {
        try {
            //this.bucket.getFile()
            const fileImg = this.bucket.getFileView({ 
                     bucketId: conf.appwriteBucketId , 
                       fileId: fileId
                      });
            return fileImg;
        } catch(error){
            console.log("appwrite service::getFileImg::error::",error);
        }
    }
}

const service = new Service();
export default service;