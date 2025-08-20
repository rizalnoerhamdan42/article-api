<?php


namespace App\Http\Requests;


use Illuminate\Foundation\Http\FormRequest;


class StoreUpdatePostRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }


    public function rules()
    {
        return [
            'title' => ['required', 'string', 'min:20', 'max:200'],
            'content' => ['required', 'string', 'min:200'],
            'category' => ['required', 'string', 'min:3', 'max:100'],
            'status' => ['required', 'string', 'in:publish,draft,thrash'],
        ];
    }


    public function messages()
    {
        return [
            'title.required' => 'Title wajib diisi',
            'title.min' => 'Title minimal 20 karakter',
            'content.required' => 'Content wajib diisi',
            'content.min' => 'Content minimal 200 karakter',
            'category.required' => 'Category wajib diisi',
            'category.min' => 'Category minimal 3 karakter',
            'status.required' => 'Status wajib diisi',
            'status.in' => 'Status harus salah satu dari: publish, draft, thrash',
        ];
    }
}