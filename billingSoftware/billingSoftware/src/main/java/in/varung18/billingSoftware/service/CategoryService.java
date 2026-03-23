package in.varung18.billingSoftware.service;

import in.varung18.billingSoftware.io.CategoryRequest;
import in.varung18.billingSoftware.io.CategoryResponse;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

public interface CategoryService {
    CategoryResponse add (CategoryRequest request, MultipartFile file);

    List<CategoryResponse> read();

    void delete (String categoryId);
}
