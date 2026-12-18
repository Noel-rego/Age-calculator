# Age-calculator
Will calculate age of a person ,template used from Front-end Mirror.

# comming back to this project after a long tume
So .....trying to go over and reunderstand what ihve done.

# working on Javascript
found how to find a solution for finding number of days in previous using "new Date" builtin functifon in js.,.get date etc works
how .value works.

Took a long time getting the logic down, for all the cases ...learnt that this can be done by trial and applying varius data sets to error check.

# Error hadling
Finnaly compleated all the error handling for various cases that may occur and show error below the output boxes accordingly.

prgm5
#include <stdio.h>
#include <string.h>
#define MAX_ELE 30
int f(char s) {
    switch(s) {
        case '+': case '-': return 2;
        case '*': case '/': return 4;
        case '$': case '^': return 5;
        case '(': return 0;
        case '#': return -1;
        default: return 8;
    }
}
int g(char s) {
    switch(s) {
        case '+': case '-': return 1;
        case '*': case '/': return 3;
        case '$': case '^': return 6;
        case '(': return 9;
        case ')': return 0;
        default: return 7;
    }
}
int main() {
    char c, s[MAX_ELE] = {'#'};
    char inf[MAX_ELE];
    char pf[MAX_ELE];
    int top = 0, i, j = 0; // top=0 because '#' is already stored in stack
    printf("enter the infix expression\n");
    scanf("%s", inf);
    for(i = 0; i < strlen(inf); i++) {
        c = inf[i];
        // STEP 1
        while(f(s[top]) > g(c)) {
            pf[j] = s[top];
            j++;
            top--;
        }
        // STEP 2
        if(f(s[top]) != g(c))
            s[++top] = c;
        else
            top--;
    }
    for(; s[top] != '#'; top--)
        pf[j++] = s[top];
    pf[j] = '\0';
    printf("the postfix expression:%s\n", pf);
    return 0;
}





prgm5
#include <stdio.h>
#define sz 3
void enq(int *, int *, int *);
void deq(int *, int *, int *, int *);
void disp(int *, int, int);
int main() {
    int q[sz];
    int f = 0, r = -1, cnt = 0;
    int ch;
    while (1) {
        printf("\n1. Enqueue\n2. Dequeue\n3. Display\n4. Exit\n");
        printf("Enter choice: ");
        scanf("%d", &ch);
        switch (ch) {
            case 1:
                enq(q, &r, &cnt);
                break;
            case 2:
                deq(q, &f, &r, &cnt);
                break;
            case 3:
                disp(q, f, cnt);
                break;
            case 4:
                return 0;
            default:
                printf("Invalid choice\n");
        }
    }
}
void enq(int *q, int *r, int *cnt) {
    if (*cnt == sz)
        printf("Queue overflow\n");
    else {
        int tkt;
        printf("Enter Ticket Number: ");
        scanf("%d", &tkt);
        *r = (*r + 1) % sz;
        q[*r] = tkt;
        (*cnt)++;
    }
}
void deq(int *q, int *f, int *r, int *cnt) {
    if (*cnt == 0)
        printf("Queue Underflow\n");
    else {
        printf("Ticket: %d deleted\n", q[*f]);
        *f = (*f + 1) % sz;
        (*cnt)--;
        if (*cnt == 0) {
            *f = 0;
            *r = -1;
        }
    }
}
void disp(int *q, int f, int cnt) {
    if (cnt == 0)
        printf("Circular queue empty\n");
    else {
        printf("Waiting calls in queue:\n");
        for (int i = 0; i < cnt; i++) {
            printf("Ticket: %d\n", q[f]);
            f = (f + 1) % sz;
        }
    }
}








prgm9
#include <stdio.h>
#include <stdlib.h>
#define SIZE 20
void bfs(int, int, int [][SIZE], int []);
int main() {
    int n, amat[SIZE][SIZE], source, visited[SIZE] = {0}, i, j;
    printf("Enter number of vertices:\n");
    scanf("%d", &n);
    printf("Enter the adjacency matrix:\n");
    for(i = 0; i < n; i++)
        for(j = 0; j < n; j++)
            scanf("%d", &amat[i][j]);
    printf("The adjacency matrix is:\n");
    for(i = 0; i < n; i++) {
        for(j = 0; j < n; j++)
            printf("%d\t", amat[i][j]);
        printf("\n");
    }
    printf("Give the source:\n");
    scanf("%d", &source);
    bfs(n, source, amat, visited);
    for(i = 0; i < n; i++) {
        if(visited[i] == 0)
            printf("%d is not reachable\n", i);
        else
            printf("%d is reachable\n", i);
    }
    return 0;
}
void bfs(int n, int source, int amat[][SIZE], int visited[]) {
    int q[SIZE], r = 0, f = 0, u, v;
    visited[source] = 1;
    q[r] = source;
    while(f <= r) {
        u = q[f++];
        for(v = 0; v < n; v++) {
            if((amat[u][v] == 1) && (visited[v] == 0)) {
                q[++r] = v;
                visited[v] = 1;
            }
        }
    }
}



prgm8
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

struct tree {
    char isbn[14], btitle[40];
    struct tree *rlink, *llink;
};

typedef struct tree nd;

nd* insert(nd *);
void inorder(nd *);
void preorder(nd *);
void postorder(nd *);
int search(nd *, char *);

int main() {
    nd *root = NULL;
    int choice, flag;
    char isbn[14];
    for (;;) {
        printf("\nEnter\n1. Insert\n2. Inorder\n");
        printf("3. Preorder\n4. Postorder\n5. Search\n");
        printf("6. Exit\nChoice: ");
        scanf("%d", &choice);
        switch (choice) {
            case 1:
                root = insert(root);
                break;
            case 2:
                inorder(root);
                break;
            case 3:
                preorder(root);
                break;
            case 4:
                postorder(root);
                break;
            case 5:
                printf("Enter the ISBN to be searched:\n");
                scanf("%s", isbn);
                flag = search(root, isbn);
                if (flag == -1)
                    printf("Unsuccessful search!!!\n");
                else
                    printf("Successful search!!!\n");
                break;
            case 6:
                exit(0);
            default:
                printf("Invalid choice\n");
        }
    }
}
int search(nd *root, char *key) {
    if (root != NULL) {
        if (strcmp(key, root->isbn) == 0)
            return 1;
        if (strcmp(key, root->isbn) < 0)
            return search(root->llink, key);
        return search(root->rlink, key);
    }
    return -1;
}
void preorder(nd *r) {
    if (r) {
        printf("%s:%s\n", r->isbn, r->btitle);
        preorder(r->llink);
        preorder(r->rlink);
    }
}
void postorder(nd *r) {
    if (r) {
        postorder(r->llink);
        postorder(r->rlink);
        printf("%s:%s\n", r->isbn, r->btitle);
    }
}
void inorder(nd *r) {
    if (r != NULL) {
        inorder(r->llink);
        printf("%s:%s\n", r->isbn, r->btitle);
        inorder(r->rlink);
    }
}
nd* insert(nd *root) {
    int n, i, flag, cv;
    nd *temp, *prev;
    printf("Enter number of nodes\n");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        nd *t = malloc(sizeof(nd));
        printf("Enter ISBN and Book-Title (no spaces):\n");
        scanf("%s", t->isbn);
        scanf(" %s", t->btitle);
        t->rlink = t->llink = NULL;
        if (root == NULL) {
            root = t;
            continue;
        }
        prev = root;
        temp = root;
        flag = 0;
        while (temp) {
            cv = strcmp(t->isbn, temp->isbn);
            if (cv == 0) {
                printf("Redundant data\n");
                free(t);
                flag = 1;
                break;
            }
            prev = temp;
            if (cv < 0)
                temp = temp->llink;
            else
                temp = temp->rlink;
        }
        if (flag == 1)
            continue;
        if (cv < 0)
            prev->llink = t;
        else
            prev->rlink = t;
    }
    return root;
}




prgm6
#include <stdio.h>
#include <stdlib.h>
struct Student {
    char usn[15], nm[50], pgm[30], ph[15];
    int sem;
    struct Student* next;
};
typedef struct Student std;
#define Accept(X) printf("Enter USN: "); \
    scanf("%s", X->usn); \
    printf("Enter Name: "); \
    scanf(" %[^\n]", X->nm); \
    printf("Enter Programme: "); \
    scanf(" %[^\n]", X->pgm); \
    printf("Enter Semester: "); \
    scanf("%d", &X->sem); \
    printf("Enter Phone Number: "); \
    scanf("%s", X->ph);
#define Display(X) printf("USN: %s ", X->usn); \
    printf("Name: %s ", X->nm); \
    printf("Programme: %s ", X->pgm); \
    printf("Semester: %d ", X->sem); \
    printf("Phone Number: %s\n", X->ph);
std* createStudent(std *);
std* insertFront(std *);
std* insertEnd(std *);
void display(std *);
std* deleteFront(std *);
std* deleteEnd(std *);
int main() {
    std *first = NULL;
    int ch;
    for (;;) {
        printf("\n1. Create N students (Front insertion)\n");
        printf("2. Display\n");
        printf("3. Insert end\n4. Delete end\n");
        printf("5. Insert front\n6. Delete front\n");
        printf("7. Exit\nChoice: ");
        scanf("%d", &ch);
        switch (ch) {
            case 1: first = createStudent(first); break;
            case 2: display(first); break;
            case 3: first = insertEnd(first); break;
            case 4: first = deleteEnd(first); break;
            case 5: first = insertFront(first); break;
            case 6: first = deleteFront(first); break;
            case 7: return 0;
            default: printf("Invalid choice\n");
        }
    }
}
void display(std* head) {
    if (head == NULL) {
        printf("No student records available.\n");
        return;
    }
    std* t = head;
    for (; t != NULL; t = t->next)
        printf("USN: %s | Name: %s | Programme: %s | Semester: %d | Phone: %s\n",
               t->usn, t->nm, t->pgm, t->sem, t->ph);
}
std* insertFront(std *head) {
    std *t = malloc(sizeof(std));
    Accept(t);
    t->next = head;
    return t;
}
std* createStudent(std *f) {
    std* nS;
    int n, i;
    printf("Enter number of students to add: ");
    scanf("%d", &n);
    for (i = 0; i < n; i++) {
        nS = (std*)malloc(sizeof(std));
        Accept(nS);
        nS->next = f;
        f = nS;
    }
    return f;
}
std* insertEnd(std* head) {
    std* nS = malloc(sizeof(std));
    Accept(nS);
    nS->next = NULL;
    if (head == NULL)
        head = nS;
    else {
        std* t = head;
        while (t->next != NULL)
            t = t->next;
        t->next = nS;
    }
    return head;
}
std* deleteFront(std* head) {
    if (head != NULL) {
        std* t = head;
        head = head->next;
        Display(t);
        free(t);
        return head;
    } else {
        printf("List is empty. Nothing to delete.\n");
        return NULL;
    }
}
std* deleteEnd(std* head) {
    if (head == NULL) {
        printf("List is empty. Nothing to delete.\n");
        return NULL;
    }
    std *cur, *prev;
    for (cur = head, prev = NULL; cur->next != NULL; prev = cur, cur = cur->next);
    Display(cur);
    free(cur);
    if (prev == NULL) // Only one node in SLL
        return NULL;
    prev->next = NULL;
    return head;
}




prgm7
#include <stdio.h>
#include <stdlib.h>
struct Employee {
    char ssn[15], name[50], dept[30], phone[15];
    char desig[40];
    float sal;
    struct Employee *llink, *rlink;
};

typedef struct Employee emp;
#define Accept(x) printf("Enter SSN: "); \
    scanf("%s", x->ssn); \
    printf("Enter Name: "); \
    scanf(" %[^\n]", x->name); \
    printf("Enter Department: "); \
    scanf(" %[^\n]", x->dept); \
    printf("Enter Designation: "); \
    scanf("%s", x->desig); \
    printf("Enter Salary: "); \
    scanf("%f", &(x->sal)); \
    printf("Enter Phone: "); \
    scanf("%s", x->phone); \
    x->llink = x->rlink = NULL;
#define Display(x) \
    printf("%s %s %s %s %s %0.2f\n", x->ssn, x->name, x->dept, \
           x->phone, x->desig, x->sal);
emp* createEmployee(emp *);
void display(emp *);
emp* insertFront(emp *);
emp* insertEnd(emp *);
emp* deleteFront(emp *);
emp* deleteEnd(emp *);
int main() {
    emp *first = NULL;
    int ch;
    for (;;) {
        printf("\n\t*** Employee Record Management System ***\n");
        printf("1. Create list with N employee (End insertion)\n");
        printf("2. Display and count\n3. Insert end\n4. Delete end\n");
        printf("5. Insert front\n6. Delete front\n7. Exit\nChoice: ");
        scanf("%d", &ch);
        switch (ch) {
            case 1: first = createEmployee(first); break;
            case 2: display(first); break;
            case 3: first = insertEnd(first); break;
            case 4: first = deleteEnd(first); break;
            case 5: first = insertFront(first); break;
            case 6: first = deleteFront(first); break;
            case 7: return 0;
            default: printf("Invalid choice\n");
        }
    }
}
emp* createEmployee(emp *f) {
    emp *t = NULL, *last = NULL;
    int n, i;
    printf("Enter number of Employees to add: ");
    scanf("%d", &n);
    if (n <= 0) return f;
    t = (emp*)malloc(sizeof(emp));
    Accept(t)
    if (f == NULL) {
        f = t;
    } else {
        for (last = f; last->rlink != NULL; last = last->rlink);
        last->rlink = t;
        t->llink = last;
    }
    last = t;
    for (i = 1; i < n; i++) {
        t = (emp*)malloc(sizeof(emp));
        Accept(t)
        last->rlink = t;
        t->llink = last;
        last = t;
    }
    return f;
}
emp* insertFront(emp *f) {
    emp *t = malloc(sizeof(emp));
    Accept(t)
    if (f != NULL) {
        t->rlink = f;
        f->llink = t;
    }
    return t;
}
emp* insertEnd(emp *f) {
    emp *t = malloc(sizeof(emp));
    Accept(t)
    if (f == NULL)
        return t;
    emp *last = f;
    for (; last->rlink != NULL; last = last->rlink);
    last->rlink = t;
    t->llink = last;
    return f;
}
emp* deleteFront(emp *f) {
    if (f == NULL) {
        printf("DLL is empty\n");
        return f;
    }
    Display(f)
    emp *t = f->rlink;
    free(f);
    if (t == NULL)
        return NULL;
    t->llink = NULL;
    return t;
}

emp* deleteEnd(emp *f) {
    if (f == NULL) {
        printf("DLL is empty\n");
        return NULL;
    }
    emp *prev = NULL, *last = f;
    for (; last->rlink != NULL; prev = last, last = last->rlink);
    Display(last)
    free(last);
    if (prev == NULL)
        return NULL;
    prev->rlink = NULL;
    return f;
}
void display(emp *f) {
    int cnt = 0;
    if (f == NULL) {
        printf("No Employee records available.\n");
        return;
    }
    printf("\nEmployee Records\n");
    for (; f != NULL; cnt++, f = f->rlink)
        Display(f)
    printf("\nTotal number of nodes are %d\n", cnt);
}







