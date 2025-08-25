
/**
 * 由 Fantastic-admin 提供技术支持
 * Powered by Fantastic-admin
 * https://fantastic-admin.github.io
 */

import{H as a}from"./index-DxYxDPsD.js";const l={fetchKnowledgeList:t=>a.get("knowall/list",{params:t}).then(n=>n.data&&n.data.data?{rows:n.data.data.list||[],count:n.data.data.count||0}:{rows:[],count:0}),fetchUserKnowledge:t=>{const{userId:n,...d}=t;return a.get(`knowall/admin/user/${n}`,{params:d}).then(e=>e.data&&e.data.data?{rows:e.data.data.list||[],count:e.data.data.count||0}:{rows:[],count:0})},addKnowledge:t=>a.post("knowall/admin/add",t),updateKnowledge:t=>{const{know_uid:n,...d}=t;return a.put(`knowall/admin/update/${n}`,d)},deleteKnowledge:t=>a.delete(`knowall/admin/delete/${t.know_uid}`),setKnowledgeStatus:t=>{const{know_uid:n,is_public:d}=t;return a.put(`knowall/admin/set_public/${n}`,{is_public:d})},fetchKnowledgeContent:t=>{const{know_id:n,...d}=t;return a.get(`knowall/admin/contents/${n}`,{params:d}).then(e=>e.data&&e.data.data?{rows:e.data.data.list||[],count:e.data.data.count||0}:{rows:[],count:0})},deleteKnowledgeContent:t=>a.delete(`knowall/admin/content/${t.id}`),adminAddKnowledgeContent:t=>a.post("knowall/admin/content/add",t),adminUpdateKnowledgeContent:t=>a.put(`knowall/admin/content/update/${t.id}`,{know_id:t.know_id,text:t.text,page_number:t.page_number})};export{l as A};
