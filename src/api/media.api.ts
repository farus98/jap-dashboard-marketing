import {ReqGetArticleListDTO} from '@/lib/commons/dto/request/article.dto';
import {
  IArticleDetail,
  IArticleList,
  IMedia,
  ResponseAPI,
} from '@/lib/commons/interfaces';

import {Get, Post, Put, Delete} from './base.api';
import {MediaReferenceType} from '@/lib/commons/enums/media.enum';

const urlMedia = '/api/media/upload_image';

// http://localhost:3000/api/media/upload_image/:reference_type/:slug

// export async function fetchApiArticleList(
//   props: ReqGetArticleListDTO
// ): Promise<ResponseAPI<IArticleList[]>> {
//   try {
//     return await Get(urlV1Article, {...props});
//   } catch (error: any) {
//     console.log('error fetch article list', error);
//     throw new Error(error);
//   }
// }

// export async function fetchApiArticleDetail(
//   article_id: string
// ): Promise<ResponseAPI<IArticleDetail>> {
//   try {
//     return await Get(`${urlV1Article}/${article_id}`);
//   } catch (error: any) {
//     console.log('error fetch article detail', error);
//     throw new Error(error);
//   }
// }

export async function uploadImages(
  files: any[],
  reference_id: number | string,
  reference_type: MediaReferenceType,
  folder_name: string
): Promise<ResponseAPI<IMedia[]>> {
  //isi data reference_id

  const formData = new FormData();
  files.forEach(file => {
    formData.append('media_image', file); // multiple files :contentReference[oaicite:0]{index=0}
  });

  formData.append('reference_id', reference_id.toString());
  formData.append('reference_type', reference_type);
  formData.append(
    'folder_name',
    folder_name.replace(/,/g, '').replace(/\s/g, '-')
  );

  try {
    return await Post<IMedia[]>(urlMedia, formData);
  } catch (error) {
    throw new Error('Failed to upload image');
  }
}

export async function uploadImageNew(
  files: any[],
  reference_id: number,
  reference_type: MediaReferenceType,
  folder_name: string
) {
  //isi data reference_id

  const formData = new FormData();
  files.forEach(file => {
    formData.append('media_image', file); // multiple files :contentReference[oaicite:0]{index=0}
  });

  formData.append('reference_id', reference_id.toString());
  formData.append('reference_type', reference_type);
  formData.append('folder_name', folder_name);
  console.log('images sini', formData);

  try {
    await Post<IMedia>(urlMedia, formData);
  } catch (error) {
    throw new Error('Failed to upload image');
  }
}

export async function uploadImagesAntd(
  files: any[],
  reference_id: number,
  reference_type: MediaReferenceType,
  folder_name: string
) {
  //isi data reference_id
  // console.log('files antd', files);

  const formData = new FormData();

  const filesOld: any = [];

  files.forEach(file => {
    if (file.url || file.status == 'Done') {
      filesOld.push(file.media_id);
    } else {
      formData.append('media_image', file.originFileObj); // multiple files :contentReference[oaicite:0]{index=0}
    }
  });
  console.log('files', filesOld);

  formData.append('files_old', filesOld.join(','));
  formData.append('reference_id', reference_id.toString());
  formData.append('reference_type', reference_type);
  formData.append('folder_name', folder_name);
  console.log('form data antd', formData);
  // return true;
  try {
    return await Post<IMedia>(urlMedia, formData);
  } catch (error) {
    console.log('error upload image ANTD', error);

    throw new Error('Failed to upload image ANTD');
  }
}
