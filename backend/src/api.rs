use actix_web::{HttpResponse, Responder, get, web::Data};
use serde::Serialize;
use sqlx::FromRow;

use crate::AppState;

#[derive(Serialize, FromRow)]
struct Employee {
    employeeid: i32,
    employeename: String,
    uname: String,
    pword: String,
    password: String,
    ref_positionid: i32,
    ref_designationid: i32,
    is_approver: i32,
    is_finalapprover: i32,
    is_assessment: i32,
    is_reviewer: i32,
    is_evaluator: i32,
    is_inspector: i32,
    is_delete: i32,
    imagepath: String,
    sigimage: String,
    is_supervisor: i32,
    is_guest: i32,
    is_online: i32,
    is_head: i32,
    is_reset: i32
}

#[get("/employee")]
pub async fn sample(app_state: Data<AppState>) -> impl Responder {
    let query =
        sqlx::query_as::<_, Employee>("SELECT * FROM employee")
            .fetch_all(&app_state.pool)
            .await;

    match query {
        Ok(result) => HttpResponse::Ok().json(result),
        Err(_) => HttpResponse::BadRequest().into(),
    }
}
