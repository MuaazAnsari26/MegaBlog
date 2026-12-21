import conf from "../conf/conf.js";

import { Client, Account , ID, Databases, Storage, Query } from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
        this.bucket = new Storage(this.client);
    }

    //used slug as unique id for post because we want to use it in url so it should be unique and readable
    //aur featured image me jo ham bucket me is post ki image upload krenge uski id hogi
    //zahir hai na database to relational hai tables wala to usme image thodi hogi to ham usko bucket me upload krenge aur uski id ko database me store krenge
    async createPost({ title, slug, content, featuredimage,status,userId }) {
          try {
            return await this.databases.createDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, slug, 
              { 
              title, 
              content, 
              featuredimage,
              status, 
              userId });

          } catch(error){
                console.log("appwrite service::createPost::error::",error);
            }

    }

    //since slug is unique id for post so we take it separately for ease
    async updatePost(slug,{ title, content, featuredimage,status }) {
        try {
            return await this.databases.updateDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, slug,
                {
                    title,
                    content,
                    featuredimage,
                    status
                });
        } catch(error){
            console.log("appwrite service::updatePost::error::",error);
        }

    }

    async deletePost(slug) {  
      try {
           await this.databases.deleteDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, slug);
            return true;
      } catch(error){
          console.log("appwrite service::deletePost::error::",error);
      }
        return false;
    }

    //one post
    async getPost(slug) {
        try {
            return await this.databases.getDocument(conf.appwriteDatabaseId, conf.appwriteCollectionId, slug);
        } catch(error){
            console.log("appwrite service::getPost::error::",error);
        }
    }
    //all posts which are active
    async getPosts(queries = [Query.equal("status", "active")]) {
        try {
            return await this.databases.listDocuments(conf.appwriteDatabaseId, conf.appwriteCollectionId, queries);
        } catch(error){
            console.log("appwrite service::getPosts::error::",error);
        }
        return false;
    }


    //FILE UPLOAD SERVICE


    async uploadFile(file) {
        try {
            const response = await this.bucket.createFile(conf.appwriteBucketId, ID.unique(), file);
            return response;
        } catch(error){
            console.log("appwrite service::uploadFile::error::",error);
        }
        return false;
    }

    async deleteFile(fileId) {
        try {
            await this.bucket.deleteFile(conf.appwriteBucketId, fileId);
            return true;
        } catch(error){
            console.log("appwrite service::deleteFile::error::",error);
        }
        return false;
    }

    //ye puri file nahi hoti like thumbnail hoti hai ya preview hota hai to ye url return krta hai
    getFilePreviewUrl(fileId) {
        try {
            return this.bucket.getFilePreview(conf.appwriteBucketId, fileId);
        } catch(error){
            console.log("appwrite service::getFilePreviewUrl::error::",error);
        }
    }
}

const service = new Service();
export default service;