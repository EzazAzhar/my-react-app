pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out React application'
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Test') {
            steps {
                sh 'npm run test:run'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t my-react-app:v1 .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
                        docker tag my-react-app:v1 "$DOCKER_USER/my-react-app:v1"
                        docker push "$DOCKER_USER/my-react-app:v1"
                        docker logout
                    '''
                }
            }
        }

        stage('Deploy') {
            steps {
                sh '''
                    docker stop react-frontend || true
                    docker rm react-frontend || true
                    docker run -d --name react-frontend -p 8084:80 my-react-app:v1
                '''
            }
        }
    }
}
