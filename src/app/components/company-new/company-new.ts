import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-company-new',
  styleUrl: './company-new.css',
  templateUrl: './company-new.html',
})
export class CompanyNew {
  public static readonly PHONE_PATTERN = /^\+[0-9]{9,11}$/;

  public newCompanyForm:FormGroup;

  constructor(){
    this.newCompanyForm=new FormGroup({
      'name':new FormControl(null, [Validators.required, Validators.minLength(2), Validators.maxLength(30)]),
      'code':new FormControl(null, [Validators.pattern(/^[0-9]+$/)]),
      'vat_code':new FormControl(null, [Validators.pattern(/^(LT)?[0-9]+$/)]),
      'address':new FormControl(null),
      'email':new FormControl(null, [Validators.required, Validators.email]),
      'phone':new FormControl(null, [Validators.pattern(CompanyNew.PHONE_PATTERN)]),
      'contacts':new FormArray([])
    });
  }

  get contacts(){
    return (this.newCompanyForm.get("contacts") as FormArray).controls;
  }

  public addContact(){
    (this.newCompanyForm.get("contacts") as FormArray).push(this.newContactGroup());
  }

  public removeContact(i:number){
    (this.newCompanyForm.get("contacts") as FormArray).removeAt(i);
  }

  public isInvalid(path:string){
    const control=this.newCompanyForm.get(path);
    return !!control && !control.valid && control.touched;
  }

  public registerCompany(){
    console.log(this.newCompanyForm.value);
  }

  private newContactGroup(){
    return new FormGroup({
      'name':new FormControl(null, [Validators.required]),
      'surname':new FormControl(null, [Validators.required]),
      'position':new FormControl(null),
      'phone':new FormControl(null, [Validators.pattern(CompanyNew.PHONE_PATTERN)]),
    });
  }
}
